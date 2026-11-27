
import React from 'react'
import { useState, useEffect } from 'react'
import Loader from './Loader';
import './index.css';

const Fetch = () => {
    const [products, setProducts] = useState([]);
    const [loading, SetLoading] = useState(true);
    const [error, setError] = useState(null)
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('all');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://dummyjson.com/products')
                const data = await response.json();
                console.log(data.products);
                setProducts(data.products);

            } catch (error) {
                console.error("Xatolik: ", error.message);
                setError(error.message)
            }
            finally {
                SetLoading(false)
            }
        }
        fetchProducts()
    }, [])

    const searchData = products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    const filterData = searchData.filter((item) =>
        category === 'all' || item.category === category
    );

    const sortData = [...filterData];

    if (sort === 'past') {
        sortData.sort((a, b) => a.price - b.price);
    }

    if (sort === 'tepa') {
        sortData.sort((a, b) => b.price - a.price);
    }

    return (
        <div>
            <h1>Mahsulotlar ruyhati</h1>

            <div className='inp'>
                <input
                    type="text"
                    placeholder='Ismini kiriting'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="all">All narxlar</option>
                    <option value="past">pastdan tepaga</option>
                    <option value="tepa">tepadan pastga</option>
                </select>

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="all">All kategoriyalar</option>
                    <option value="beauty">beauty</option>
                    <option value="fragrances">fragrances</option>
                    <option value="furniture">furniture</option>
                    <option value="groceries">groceries</option>
                </select>
            </div>

            {loading && <Loader />}

            {error && <p className='text-center text-red-500'>Xatolik yuz berdi</p>}

            <div>
                {sortData.map((item) => {
                    return (
                        <div className="cardlar" key={item.id}>
                            <div className='card'>
                                <img src={item.images[0]} alt={item.title} />
                                <h2>{item.title}</h2>
                                <h2>{item.id}</h2>
                                <h2>{item.category}</h2>
                                <p>{item.price}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Fetch;
