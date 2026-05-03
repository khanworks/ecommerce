const ProductModel=require('../models/productModel')
exports.getProducts = async (req,res,next)=>{
    const query=req.query.keyword?{name:{
        $regex:req.query.keyword,
        $options:'i'
    }}:{}
    const products = await ProductModel.find(query);

    res.json({
        success:true,
        products:products,
        message:'Get products working'
    })
}

exports.getSingleProduct = async (req,res,next)=>{ 
    console.log(req.params.id, "id");
    try {
       const singleproduct=await ProductModel.findById(req.params.id);
    res.json({
        success:true,
        singleproduct:singleproduct,
        message:'Get single products working'
    }) 
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }
    
}