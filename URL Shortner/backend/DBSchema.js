import mongoose from 'mongoose';

const url_schema = mongoose.Schema({
    original_url:{
        type:String,
        required:true,
        unique:true
    },
    shortCode:{
        type:String,
        required:true,
        unique:true
    },
    CreatedAt:{
        type:Date,
        default:Date.now,
    },
    clicks:{
        type: Number,
        default:0,
    },
});

export default mongoose.model('Url', url_schema);
