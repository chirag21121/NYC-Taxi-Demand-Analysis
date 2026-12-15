
import java.io.IOException;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class TripsPerHour {

    public static class TripMapper
            extends Mapper<Object, Text, Text, IntWritable> {

        private final Text hour = new Text();
        private final IntWritable one = new IntWritable(1);

        public void map(Object key, Text value, Context context)
                throws IOException, InterruptedException {

            String line = value.toString();

            // Skip CSV header
            if (line.startsWith("VendorID")) {
                return;
            }

            String[] fields = line.split(",", -1);

            if (fields.length < 4) {
                return;
            }

            try {
                // Pickup datetime is the second column
                String pickupTime = fields[1].replace("\"", "").trim();

                if (pickupTime.length() >= 13) {
                    String pickupHour = pickupTime.substring(11, 13);

                    int h = Integer.parseInt(pickupHour);

                    if (h >= 0 && h <= 23) {
                        hour.set(pickupHour);
                        context.write(hour, one);
                    }
                }
            } catch (Exception e) {
                context.getCounter("Taxi Records", "Invalid Records").increment(1);
            }
        }
    }

    public static class TripReducer
            extends Reducer<Text, IntWritable, Text, IntWritable> {

        private final IntWritable result = new IntWritable();

        public void reduce(Text key, Iterable<IntWritable> values,
                           Context context)
                throws IOException, InterruptedException {

            int total = 0;

            for (IntWritable value : values) {
                total += value.get();
            }

            result.set(total);
            context.write(key, result);
        }
    }

    public static class TripCombiner extends TripReducer {
    }

    public static void main(String[] args) throws Exception {

        if (args.length != 2) {
            System.err.println("Usage: TripsPerHour <input> <output>");
            System.exit(2);
        }

        Configuration conf = new Configuration();

        Job job = Job.getInstance(conf, "Taxi Trips Per Pickup Hour");

        job.setJarByClass(TripsPerHour.class);

        job.setMapperClass(TripMapper.class);
        job.setCombinerClass(TripCombiner.class);
        job.setReducerClass(TripReducer.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
