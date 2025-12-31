import React from 'react';
import { FaRegBookmark, FaShareAlt, FaStar, FaEye } from 'react-icons/fa';

const NewsCard = ({ news }) => {

    const {
        title,
        author,
        thumbnail_url,
        details,
        rating,
        total_view,
    } = news;

    const formattedDate = new Date(
        news.author.published_date
    ).toLocaleDateString();

    return (
        <div className='card bg-base-200 shadow-md mb-6'>

            {/* author + share */}
            <div className='flex bg-base-200 justify-between items-center p-4'>
                <div className='flex items-center gap-3'>
                    <div className='avatar'>
                        <div className='w-10 rounded-full'>
                            <img src={author.img} alt={author.name} />
                        </div>
                    </div>
                    <div>
                        <h2 className='font-bold text-sm'>{author.name}</h2>
                        <p className='text-xs text-gray-500'>{formattedDate}</p>
                    </div>
                </div>

                <button className='text-gray-500 hover:text-primary flex gap-3'>
                    <FaRegBookmark />
                    <FaShareAlt />
                </button>
            </div>

            {/* title */}
            <div className='px-4'>
                <h2 className='text-lg font-bold text-primary hover:underline cursor-pointer'>
                    {title}
                </h2>
            </div>

            {/* img */}
            <div className='px-4 py-2'>
                <img
                    src={thumbnail_url}
                    alt={title}
                    className='w-full h-48 object-cover rounded-sm'
                />
            </div>

            {/* details */}
            <div className='px-4 text-sm text-gray-700'>
                {
                    details.length > 200 ? (
                        <>
                            {details.slice(0, 200)}...
                            <span className='text-primary font-semibold cursor-pointer hover:underline ml-1'>
                                Read More
                            </span>
                        </>
                    ) : (
                        details
                    )
                }
            </div>

            {/* rating + views */}
            <div className='px-4 py-4 flex justify-between items-center border-t mt-4'>
                
                {/* rating */}
                <div className='flex items-center gap-1 text-orange-400'>
                    <FaStar />
                    <span className='font-semibold text-gray-700'>
                        {rating?.number}
                    </span>
                </div>

                {/* views */}
                <div className='flex items-center gap-2 text-gray-500'>
                    <FaEye />
                    <span className='font-semibold'>
                        {total_view}
                    </span>
                </div>

            </div>

        </div>
    );
};

export default NewsCard;
