import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';




const App = () => {


  const [data, setdata] = useState([]);
  const [next, setnext] = useState(1);


  // const [prev, setprev] = useState(0);




  function nextpage() {
    window.scrollTo({ top: 0 })
    setnext(next + 1);
    // console.log(next);

  }

  function prevpage() {
    if (next > 1) {
      setnext(next - 1);
      // console.log(next);
    }
  }


  useEffect(() => {
    async function getData() {
      const responce = await axios.get(`https://picsum.photos/v2/list?page=${next}&limit=20`);
      setdata(responce.data);
    }
    getData();
  }, [next]);




  let printData = '';

  if (data.length > 0) {

    printData = data.map((elem, idx) => {

      return (<div className='' key={idx} >
        <a href={elem.url} target='blank'>
          <img className='bg-cover w-100 h-80  hover:scale-97  rounded-xl ' src={elem.download_url} alt="Error" />
        </a>
        <p className='text-2xl font-bold ml-2'>{elem.author}</p>
      </div>)
    })
  }






  return (
    <>

      <div id='main'>

        <div className='flex gap-10 m-15 justify-center flex-wrap'>
          {printData}
        </div>

        <div className='flex justify-center gap-30 -mt-10'>
          <button id='nextpage' className='w-30  text-xl font-bold  bg-black rounded-xl text-white p-3 my-10 hover:scale-93 cursor-pointer scroll-smooth' onClick={prevpage}> prevPage</button>
          <span className='text-black font-bold text-2xl pt-3 bg-blue-400 bolder border-2 text-center rounded-xl mt-10 w-40 h-15'> <span className=''> Page </span>{next}</span>
          <button id='prevpage' className='w-30 text-xl font-bold   bg-black rounded-xl text-white p-3 my-10 hover:scale-93 cursor-pointer' onClick={nextpage}>Next</button>
        </div>

      </div>
    </>
  )
}

export default App;