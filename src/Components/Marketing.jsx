import React, { useState } from 'react';

const Marketing = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    
    const card = [
        { URL: '/src/assets/image18.png', text: 'Creating Streamlined Safeguarding Processes with OneRen' },
        { URL: '/src/assets/image 19.png', text: 'What are your safeguarding responsibilities and how can you manage them?' },
        { URL: '/src/assets/image 20.png', text: 'Revamping the Membership Model with Triathlon Australia' }
    ];

    return (
        <>
            <div className="flex flex-col justify-center  items-center mt-20">
                <div className="text-center">
                    <h1 className="text-4xl font-semibold">Caring is the new marketing</h1>
                    <div className="w-150 mt-2">
                        <h2 className="text-[#717171]">The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.</h2>
                    </div>
                </div>
                
                <div className="flex mt-8 gap-6  justify-center">
                    {card.map((item, index) => (
                        <div 
                            key={index}
                            className="relative max-w-md w-full flex justify-center items-center"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Background Image Card */}
                            <div className="w-full h-80 rounded-2xl overflow-hidden shadow-lg">
                                <div className="w-full h-full bg-cover bg-center">
                                    <img 
                                        src={item.URL} 
                                        alt={`Card ${index + 1}`} 
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            // Fallback SVG image if actual image fails to load
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'block';
                                        }}
                                    />
                                   
                                </div>
                            </div>

                            {/* Overlapping Text Card */}
                            <div className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-[#F5F7FA] rounded-2xl shadow-xl p-6 w-11/12 transition-all duration-300 flex justify-center items-center ${
                                hoveredIndex === index ? 'shadow-2xl transform -translate-x-1/2 -translate-y-1' : ''
                            }`}>
                                <div className="space-y-4 text-center">
                                    <h2 className="text-lg font-bold text-[#717171] leading-tight">
                                        {item.text.includes('OneRen') ? (
                                            <>
                                                {item.text.split('OneRen')[0]}
                                                <span className="text-gray-700">OneRen</span>
                                            </>
                                        ) : (
                                            item.text
                                        )}
                                    </h2>

                                    <div className="flex justify-center">
                                        <button className={`inline-flex items-center space-x-2 text-[#28CB8B] font-semibold transition-all duration-200 ${
                                            hoveredIndex === index ? 'text-[#20a474]' : ''
                                        }`}>
                                            <span className="text-lg">Readmore →</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Marketing;