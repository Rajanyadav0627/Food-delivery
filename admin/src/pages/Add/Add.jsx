import React, {  useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Add = ({url}) => {

    
    const [image,setImage] = useState(false);
    const [data, setData] = useState({
        name: '',
        description: '',
        category: 'select',
        price: ''
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
         setData(data =>({...data, [name]: value}));
    } 

    // just for testing purposes

    // useEffect(()=>{
    //     console.log(data);
        
    // },[data])

    // API CAll 

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append('image', image);
        formData.append('name', data.name);
        formData.append('description', data.description);
        formData.append('category', data.category);
        formData.append('price',Number(data.price));

        const response = await axios.post(`${url}/api/food/add`,formData);
        if (response.data.success) {
            // alert('Item Added Successfully');
            setData({
                name: '',
                description: '',
                category: 'select',
                price: ''
            });
            setImage(false);
            toast.success('Item Added Successfully',response.data.message);
            
        }else {
            toast.error('Failed to Add Item',response.data.message);
            //alert('Failed to Add Item');
        }
    }

  return (
    <div className='add '>
        <form className='flex-col' onSubmit={onSubmitHandler}>
            <div className="add-img-upload flex-col">
                <p>Upload Image</p>
                <label htmlFor="image">
                    <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
                </label>
                <input onChange={(e)=>setImage(e.target.files[0])} type="file"  id='image' hidden required/>
            </div>
            <div className="add-product-name flex-col">
                <p>Product Name</p>
                <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Enter Product Name'/> 
            </div>
            <div className="add-product-description flex-col">
                <p>Product Description</p>
                <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Enter Product Description' required></textarea> 
            </div>
            <div className="add-category-price">
                <div className="add-category flex-col">
                    <p>Category</p>
                    <select onChange={onChangeHandler} name="category" required>
                        <option value="select">Select</option>
                       <option value="Salad">Salad</option>
                       <option value="Rolls">Rolls</option>
                       <option value="Pizza">Pizza</option>
                       <option value="Sandwich">Sandwich</option>
                       <option value="Cake">Cake</option>
                       <option value="Pure Veg">Pure Veg</option>
                       <option value="Pasta">Pasta</option>
                       <option value="Noodles">Noodles</option>
                    </select>
                </div>

                <div className="add-price flex-col">
                    <p> Product Price</p>
                    <input onChange={onChangeHandler} value={data.price} type="Number" name='price' placeholder='₹200'/>
                </div>
            </div>
            <button type='submit' className='add-btn'>ADD</button>
        </form>

    </div>
  )
}

export default Add