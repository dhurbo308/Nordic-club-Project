// 'use client';
// import React from 'react';
// import Image from 'next/image';
// import Container from '../../common/Container';
// import image1 from  '@/public/images/roomOne.png';
// import image2 from  '@/public/images/roomTwo.png';
// import image3 from  '@/public/images/roomThree.png';
// import image4 from  '@/public/images/roomFour.png';
// import image5 from  '@/public/images/roomFive.png';

// const rooms = [
//   { id: 1, name: 'Junior Room', price: 150, image: image1, },
//   { id: 2, name: 'Family Room', price: 200, image: image2, },
//   { id: 3, name: 'Double Room', price: 190, image: image3, },
//   { id: 4, name: 'Double Room', price: 200, image:image4, },
//   { id: 5, name: 'Superior Room', price: 150, image: image5, },
// ];

// const BookingRoom = () => {
//   return (
//     <div className='py-24'>
//         <Container>
//             <div className="max-w-[1440px] mx-auto px-6">
                
//                 {/* Room Cards Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
//                 {rooms.map((room) => (
//                     <div
//                     key={room.id}
//                     className="relative w-full max-w-[344px] h-[460px] rounded-[16px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] group"
//                     >
//                     {/* Room Image */}
//                     <Image
//                         src={room.image}
//                         alt={room.name}
//                         fill
//                         className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     />

//                     {/* Overlay */}
//                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>

//                     {/* Price + Name */}
//                     <div className="absolute bottom-6 left-6 text-white drop-shadow-md">
//                         <p className="text-sm tracking-wide opacity-90">
//                         ${room.price}/NIGHT
//                         </p>
//                         <h3 className="text-[20px] font-medium">{room.name}</h3>
//                     </div>

//                     {/* BOOK Tag */}
//                     <div className="absolute top-6 right-[-26px] bg-[#1C1C1C] px-[10px] py-[4px] rotate-90">
//                         <span className="text-[12px] font-medium tracking-[2px] text-white">
//                         BOOK
//                         </span>
//                     </div>
//                     </div>
//                 ))}
//                 </div>
//             </div>

//         </Container>
//     </div>
    
      
    
//   );
// };

// export default BookingRoom;

//2
'use client';
import React from 'react';
import Image from 'next/image';
import Container from '../../common/Container';
import Link from 'next/link';

// Import images
import image1 from '@/public/images/roomOne.png';
import image2 from '@/public/images/roomTwo.png';
import image3 from '@/public/images/roomThree.png';
import image4 from '@/public/images/roomFour.png';
import image5 from '@/public/images/roomFive.png';

const rooms = [
  { id: 1, name: 'Junior Room', price: 150, image: image1 },
  { id: 2, name: 'Family Room', price: 200, image: image2 },
  { id: 3, name: 'Double Room', price: 190, image: image3 },
  { id: 4, name: 'Deluxe Room', price: 200, image: image4 },
  { id: 5, name: 'Superior Room', price: 150, image: image5 },
];

const BookingRoom = () => {
  return (
    <div className="py-24">
      <Container>
        <div className="max-w-[1440px] mx-auto px-6">
          {/* Room Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="relative w-full max-w-[344px] rounded-[16px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] group"
              >
                {/* Fixed image container (VERY IMPORTANT) */}
                <div className="relative w-full h-[460px]">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>

                {/* Text content */}
                <div className="absolute bottom-6 left-6 text-white drop-shadow-md z-10">
                  <p className="text-sm tracking-wide opacity-90">
                    ${room.price}/NIGHT
                  </p>
                  <h3 className="text-[20px] font-medium">{room.name}</h3>
                </div>

                {/* BOOK Tag */}
                <Link
                  href={`/roomes/${room.id}`}
                  className="absolute top-6 right-[-26px] bg-[#1C1C1C] px-[10px] py-[4px] rotate-90 cursor-pointer hover:bg-[#B0814F] transition-all duration-300 z-10"
                >
                  <span className="text-[12px] font-medium tracking-[2px] text-white">
                    BOOK
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default BookingRoom;


