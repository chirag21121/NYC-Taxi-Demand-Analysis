
import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class FareTipByZone {

    public static class FareMapper
            extends Mapper<Object, Text, Text, Text> {

        private Text zone = new Text();
        private Text values = new Text();

        public void map(Object key, Text value, Context context)
                throws IOException, InterruptedException {

            String line = value.toString();

            if (line.startsWith("tpep_pickup_datetime")) return;

            String[] fields = line.split(",", -1);

            if (fields.length < 8) return;

            try {
               String pickupZone = fields[4].trim();
	       double fare = Double.parseDouble(fields[6].trim());
               double tip = Double.parseDouble(fields[7].trim());

                if (pickupZone.isEmpty() || fare <= 0 || tip < 0)
                    return;

                double tipPercentage = (tip / fare) * 100.0;

                zone.set(pickupZone);
                values.set(fare + "," + tipPercentage + ",1");

                context.write(zone, values);

            } catch (NumberFormatException e) {
                context.getCounter("Taxi Records", "Invalid Records")
                       .increment(1);
            }
        }
    }

    public static class FareReducer
            extends Reducer<Text, Text, Text, Text> {

        public void reduce(Text key, Iterable<Text> values,
                           Context context)
                throws IOException, InterruptedException {

            double totalFare = 0;
            double totalTipPercentage = 0;
            long count = 0;

            for (Text value : values) {
                String[] parts = value.toString().split(",");

                totalFare += Double.parseDouble(parts[0]);
                totalTipPercentage += Double.parseDouble(parts[1]);
                count += Long.parseLong(parts[2]);
            }

            if (count > 0) {
                double averageFare = totalFare / count;
                double averageTip = totalTipPercentage / count;

                context.write(key, new Text(
                    String.format(
                        java.util.Locale.US,
                        "Average Fare: %.2f, Average Tip Percentage: %.2f%%, Trips: %d",
                        averageFare, averageTip, count
                    )
                ));
            }
        }
    }

    public static void main(String[] args) throws Exception {

        Configuration conf = new Configuration();

        Job job = Job.getInstance(conf, "Average Fare and Tip by Zone");

        job.setJarByClass(FareTipByZone.class);

        job.setMapperClass(FareMapper.class);
       
        job.setReducerClass(FareReducer.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(Text.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
