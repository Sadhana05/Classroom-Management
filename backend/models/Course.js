import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Development', 'Design', 'Marketing', 'Business', 'Other']
    },
    createdBy: {
        type: String,
        required: [true, 'Course creator is required']
    }
}, { timestamps: true });

export default mongoose.model('Course', courseSchema);