import React, { useEffect, useState } from 'react'
import './List.css'
import axios from 'axios';
import { toast } from 'react-toastify';

const List = ({url}) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axios.get(`${url}/api/food/list`);
      
      if (res.data.success) {
        // Use the correct property name 'foods'
        setList(res.data.foods); 
      } else {
        toast.error("Error: " + res.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong while fetching the list.");
      console.error("Fetch error:", error);
    }
  }


  const removeFood = async(foodId) => {
      const res = await axios.post(`${url}/api/food/remove`,{_id:foodId});

      if(res.data.success){
        toast.success("Food removed successfully");
        await fetchList(); // Refresh the list after removal
      } else {
        toast.error("Error: " + res.data.message);
      }
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className='list add flex-col'>
      <p>All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={item._id || index} className="list-table-format">
              <img src={`${url}/images/` + item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              {/* Added buttons for functionality, you can wire them up later */}
              <p onClick={()=>removeFood(item._id)} className='cursor'>×</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List;