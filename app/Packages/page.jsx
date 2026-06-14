"use client";
import React, { useState } from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import BookingModal from '../components/BookingModal';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion'; // <-- ADDED THIS IMPORT
import 'swiper/css';
import 'swiper/css/navigation';

export default function PackagesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState({});

  // 5 Sections x 10 Cards = 50 Total Packages
  const packageSections = [
    {
      title: "International Tourist Packages",
      items: [
        { title: "Paris Dream", price: "1,25,000", days: "5 Day & 4 Night", rating: 5, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80", desc: "Experience the romance of the Eiffel Tower, Seine river cruises, and exquisite French cuisine." },
        { title: "Bali Escape", price: "65,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80", desc: "Relax on pristine beaches, explore ancient temples, and enjoy the vibrant culture of Bali." },
        { title: "Swiss Alps Adventure", price: "1,85,000", days: "6 Day & 5 Night", rating: 5, image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80", desc: "Breathtaking mountain views, scenic train rides, and world-class skiing resorts." },
        { title: "Dubai Luxury Tour", price: "85,000", days: "4 Day & 3 Night", rating: 4, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80", desc: "Desert safaris, Burj Khalifa views, and premium shopping in the heart of the UAE." },
        { title: "Singapore Highlights", price: "75,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80", desc: "Marina Bay Sands, Gardens by the Bay, and Universal Studios adventures." },
        { title: "Thailand Getaway", price: "45,000", days: "5 Day & 4 Night", rating: 4, image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80", desc: "Island hopping, vibrant street food, and historic Buddhist temples." },
        { title: "Maldives Premium", price: "1,45,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80", desc: "Stay in luxurious overwater villas surrounded by crystal clear blue waters." },
        { title: "London Explorer", price: "1,60,000", days: "5 Day & 4 Night", rating: 4, image: "https://images.unsplash.com/photo-1513635269975-5969336cd189?auto=format&fit=crop&w=600&q=80", desc: "Visit the London Eye, Buckingham Palace, and historic British museums." },
        { title: "New York City Break", price: "2,10,000", days: "6 Day & 5 Night", rating: 5, image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80", desc: "Times Square, Statue of Liberty, and Broadway shows in the city that never sleeps." },
        { title: "Tokyo Culture Tour", price: "1,75,000", days: "6 Day & 5 Night", rating: 5, image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80", desc: "Neon cityscapes, traditional shrines, sushi making, and Mount Fuji views." }
      ]
    },
    {
      title: "Domestic Tourist Packages",
      items: [
        { title: "Kerala Backwaters", price: "15,000", days: "3 Day & 2 Night", rating: 5, image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", desc: "Houseboat stays, lush green landscapes, and authentic Ayurvedic spas." },
        { title: "Rajasthan Forts", price: "18,000", days: "4 Day & 3 Night", rating: 4, image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80", desc: "Explore the pink city of Jaipur, majestic forts, and desert camp experiences." },
        { title: "Goa Beach Party", price: "12,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80", desc: "Vibrant nightlife, sandy beaches, and thrilling water sports." },
        { title: "Kashmir Paradise", price: "25,000", days: "5 Day & 4 Night", rating: 5, image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=600&q=80", desc: "Dal Lake Shikara rides, Gulmarg snow activities, and scenic valleys." },
        { title: "Himachal Escapade", price: "20,000", days: "5 Day & 4 Night", rating: 4, image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80", desc: "Manali mountains, Rohtang Pass, and cozy hillside cafe visits." },
        { title: "Andaman Islands", price: "35,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1589182376110-38c2055653b6?auto=format&fit=crop&w=600&q=80", desc: "Scuba diving, cellular jail tours, and untouched coral reefs." },
        { title: "Sikkim & Darjeeling", price: "22,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1544079549-0d32bbbd3a5a?auto=format&fit=crop&w=600&q=80", desc: "Tea gardens, Tiger Hill sunrises, and serene Buddhist monasteries." },
        { title: "Meghalaya Monsoons", price: "24,000", days: "4 Day & 3 Night", rating: 4, image: "https://images.unsplash.com/photo-1621831818812-32a265147573?auto=format&fit=crop&w=600&q=80", desc: "Living root bridges, crystal clear rivers, and the cleanest villages." },
        { title: "Ooty & Kodaikanal", price: "14,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80", desc: "Lush botanical gardens, toy train rides, and cool mountain weather." },
        { title: "Mysore & Coorg", price: "16,000", days: "3 Day & 2 Night", rating: 5, image: "https://images.unsplash.com/photo-1600021626359-523c9ce18fb5?auto=format&fit=crop&w=600&q=80", desc: "Royal palaces, coffee plantations, and magnificent waterfalls." }
      ]
    },
    {
      title: "Couple Tourist Packages",
      items: [
        { title: "Maldives Luxury", price: "95,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?auto=format&fit=crop&w=600&q=80", desc: "Private island dinners, couples spa treatments, and ocean view suites." },
        { title: "Shimla Romantic", price: "25,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1562947117-76b856338b8e?auto=format&fit=crop&w=600&q=80", desc: "Snowfall views, cozy fireside dinners, and quiet mountain walks." },
        { title: "Bali Honeymoon", price: "70,000", days: "5 Day & 4 Night", rating: 5, image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=600&q=80", desc: "Private pool villas, flower baths, and swing rides over the jungle." },
        { title: "Swiss Alps Love", price: "2,00,000", days: "6 Day & 5 Night", rating: 5, image: "https://images.unsplash.com/photo-1527668752968-14ce70a34ece?auto=format&fit=crop&w=600&q=80", desc: "Chocolate tasting, gondola rides, and luxury chalet stays." },
        { title: "Andaman Serenity", price: "40,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", desc: "Private beach walks, sunset cruises, and secluded resort living." },
        { title: "Munnar Retreat", price: "18,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80", desc: "Treehouse stays amidst sprawling tea estates and misty mornings." },
        { title: "Paris City of Love", price: "1,50,000", days: "5 Day & 4 Night", rating: 5, image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80", desc: "Champagne at the Eiffel Tower and luxury boutique shopping." },
        { title: "Goa Premium Getaway", price: "25,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1540544525890-8e1215104dcb?auto=format&fit=crop&w=600&q=80", desc: "Luxury resort stays in South Goa with private beach access." },
        { title: "Venice Magic", price: "1,80,000", days: "4 Day & 3 Night", rating: 5, image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=600&q=80", desc: "Romantic gondola rides through the historic canals of Italy." },
        { title: "Santorini Bliss", price: "1,95,000", days: "5 Day & 4 Night", rating: 5, image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=600&q=80", desc: "Breathtaking sunsets, white-washed architecture, and wine tasting." }
      ]
    },
    {
      title: "Event Management",
      items: [
        { title: "Wedding Destination", price: "5,00,000", days: "Custom Setup", rating: 5, image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80", desc: "Complete palace or beach wedding arrangements, catering, and decor." },
        { title: "Corporate Retreat", price: "2,00,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80", desc: "Team building activities, conference hall booking, and gala dinners." },
        { title: "Beach Party Event", price: "1,50,000", days: "1 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1533174000255-1f9d45e54dcb?auto=format&fit=crop&w=600&q=80", desc: "Private DJ, fire shows, and beachside cocktail setups." },
        { title: "Desert Safari Gala", price: "3,00,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1451440063999-77a8b2960d2b?auto=format&fit=crop&w=600&q=80", desc: "Luxury tents, traditional belly dancing, and grand feasts in the dunes." },
        { title: "Yacht Party Setup", price: "1,80,000", days: "Half Day Event", rating: 4, image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=600&q=80", desc: "Exclusive luxury yacht charter with premium catering and music." },
        { title: "Gala Dinner Setup", price: "1,20,000", days: "1 Night Event", rating: 5, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80", desc: "Elegant ballroom decor, multi-course meals, and live entertainment." },
        { title: "Birthday Extravaganza", price: "80,000", days: "1 Day Event", rating: 4, image: "https://images.unsplash.com/photo-1530103862676-de88b485fe18?auto=format&fit=crop&w=600&q=80", desc: "Themed decorations, professional photography, and custom cakes." },
        { title: "Product Launch", price: "2,50,000", days: "1 Day Event", rating: 5, image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80", desc: "Stage setup, lighting, media management, and VIP hospitality." },
        { title: "Festival Theme Tour", price: "1,10,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80", desc: "Curated experiences surrounding major cultural or music festivals." },
        { title: "Concert Trip", price: "90,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80", desc: "VIP tickets, luxury transport, and premium hotel accommodations." }
      ]
    },
    {
      title: "Temple Tour Packages",
      items: [
        { title: "Kashi Yatra", price: "12,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80", desc: "Ganga Aarti viewing, VIP temple darshan, and guided local tours." },
        { title: "Rameshwaram Darshan", price: "10,000", days: "2 Day & 1 Night", rating: 4, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f7416e?auto=format&fit=crop&w=600&q=80", desc: "Holy bath arrangements, temple history tours, and accommodation." },
        { title: "Tirupati Balaji", price: "8,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1621886361732-8dfd83d10006?auto=format&fit=crop&w=600&q=80", desc: "Special entry darshan tickets, tonsuring assistance, and prasadam." },
        { title: "Vaishno Devi Trek", price: "14,000", days: "3 Day & 2 Night", rating: 5, image: "https://images.unsplash.com/photo-1565552643954-15941c2c31c0?auto=format&fit=crop&w=600&q=80", desc: "Helicopter ride booking, Bhawan stay, and pony ride assistance." },
        { title: "Madurai Meenakshi", price: "6,000", days: "1 Day & 1 Night", rating: 4, image: "https://images.unsplash.com/photo-1580974511812-4b7197c36a46?auto=format&fit=crop&w=600&q=80", desc: "Detailed architectural tour and fast-track darshan facilities." },
        { title: "Chardham Yatra", price: "45,000", days: "12 Day & 11 Night", rating: 5, image: "https://images.unsplash.com/photo-1626014903706-e7667a421b53?auto=format&fit=crop&w=600&q=80", desc: "Comprehensive spiritual journey covering Yamunotri, Gangotri, Kedarnath, and Badrinath." },
        { title: "Amritsar Golden Temple", price: "11,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1587315570087-0b1359c47a5f?auto=format&fit=crop&w=600&q=80", desc: "Langar participation, Wagah border trip, and historical site visits." },
        { title: "Puri Jagannath", price: "13,000", days: "3 Day & 2 Night", rating: 4, image: "https://images.unsplash.com/photo-1599427303058-f04cb31b9dbd?auto=format&fit=crop&w=600&q=80", desc: "Darshan arrangements, beach visits, and Konark sun temple tour." },
        { title: "Somnath Jyotirlinga", price: "15,000", days: "3 Day & 2 Night", rating: 5, image: "https://images.unsplash.com/photo-1614088459429-0524dc0f3650?auto=format&fit=crop&w=600&q=80", desc: "Light and sound show tickets, coastal views, and Dwarka addition." },
        { title: "Shirdi Sai Baba", price: "9,000", days: "2 Day & 1 Night", rating: 5, image: "https://images.unsplash.com/photo-1630138980993-90d407cfb196?auto=format&fit=crop&w=600&q=80", desc: "Aarti bookings, comfortable AC transport, and premium hotel stay." }
      ]
    }
  ];

  const handleBook = (pkg) => {
    setSelected(pkg); 
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />

       {/* =========================================
         NEW TOP HERO IMAGE SECTION
      ========================================= */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Hero" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4">Our Packages</h1>
          <p className="text-lg md:text-xl font-light tracking-widest uppercase opacity-90">Discover the Sanjay Travels Difference</p>
        </motion.div>
      </section>


      <div className="pt-32 pb-20 px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-center mb-20 text-slate-900">Explore Our Packages</h1>

        {packageSections.map((section, idx) => (
          <section key={idx} className="max-w-7xl mx-auto mb-24">
            <div className="flex items-center mb-10">
              <div className="w-1.5 h-8 bg-orange-500 mr-4 rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{section.title}</h2>
            </div>
            
            {/* Manual Slide Carousel */}
            <Swiper 
              modules={[Navigation]} 
              navigation 
              spaceBetween={30} 
              slidesPerView={1} 
              breakpoints={{ 
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 } 
              }}
              className="pb-4"
            >
              {section.items.map((pkg, i) => (
                <SwiperSlide key={i} className="h-auto">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group">
                    
                    {/* Image Container with Overlapping Badge */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={pkg.image} 
                        alt={pkg.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Overlapping Days/Nights Badge */}
                      <div className="absolute -bottom-1 left-6 bg-[#ff6900] text-white text-xs font-bold px-4 py-2 rounded-t-lg shadow-lg">
                        ⏱ {pkg.days}
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.title}</h3>
                      
                      {/* Star Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star 
                            key={starIdx} 
                            size={14} 
                            className={starIdx < pkg.rating ? "fill-yellow-400 text-yellow-400" : "fill-slate-200 text-slate-200"} 
                          />
                        ))}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-slate-600 mb-6 flex-grow">{pkg.desc}</p>
                      
                      {/* Price and Button Row */}
                      <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-100">
                        <div>
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">From</p>
                          <p className="text-xl font-bold text-[#ff6900]">₹{pkg.price} <span className="text-xs text-slate-500 font-normal">Per Person</span></p>
                        </div>
                        <button 
                          onClick={() => handleBook(pkg)} 
                          className="px-5 py-2.5 bg-white border-2 border-slate-200 text-slate-700 text-sm font-bold rounded-lg hover:border-[#ff6900] hover:text-[#ff6900] transition-colors"
                        >
                          BOOK NOW →
                        </button>
                      </div>

                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        ))}
      </div>
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} selectedPackage={selected} />
      <Footer />
    </div>
  );
}