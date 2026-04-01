import React, { useEffect, useState } from 'react'
import Card from "../components/Card";
import axios from 'axios'


const Products = () => {
    const [data, setData] = useState([]);

  const fetchFiles = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/files");
      console.log(res)
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(()=>{
    fetchFiles()
  },[])

  return (
    <div className="grid mx-6 md:grid-cols-3 gap-6 px-15 py-10">
      {data.map((item, index) => (
        <Card
          key={index}
          image={item.fileUrl}
          name={item.title}
          category={item.category}
        />
      ))}
    </div>
  )
}

export default Products