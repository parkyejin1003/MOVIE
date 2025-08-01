import React,{useEffect,useState} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Drama = () => {
    const [drama, setDrama]=useState([])
    const [isLoading, setIsLoading] = useState(true);

/* https://api.themoviedb.org/3/tv/on_the_air?api_key=YOUR_API_KEY&language=ko-KR&page=1 */

    useEffect(()=>{
        axios.get(`https://api.themoviedb.org/3/tv/on_the_air?api_key=546c72b99cf64514c2c03c7ef473011b&language=ko-KR&page=1`)
        .then(res=>{
            console.log(res)
            setDrama(res.data.results)
            setIsLoading(false)
        })
    },[])
    return (
        <div className='detail'>
            <h2>TV 프로그램</h2>
            {
                isLoading ? (<div className='loading'>로딩중...</div>):(
                <div className='drama'>
                    {drama.map((item,i)=>(
                        <Link to={`/drama/${item.id}`}>
                            <div className='dramaWrap' key={i}>
                                <div className="imgBox">
                                    <img src={`https://image.tmdb.org/t/p/w154/${item.poster_path}`} alt={item.title} />
                                </div>
                                <div className="textBox">
                                    <div className="original_name">{item.original_name}</div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                )
            }
        </div>
    );
};

export default Drama;