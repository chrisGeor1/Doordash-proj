
import Navbar from "@/commponant/navbar";
import { ArrowRight, MapPin, User } from "lucide-react";

export default function Home() {
  return (
    <main>
      <Navbar />
      <header
        className="h-[80vh] w-full bg-center bg-cover bg-[url('/hero_desktop.png')]">
        <div className="flex flex-col items-center justify-center h-full gap-3">
          <span className="flex gap-2 text-white font-bold uppercase items-center">
            <img className="w-5 h-5 invert" src="/image.png"></img>
            Doordash
          </span>
          <p className="text-white uppercase font-extrabold text-xl">
            $0 Delivery fee on first order
          </p>
          <p className="text-white text-xs font-bold">Other fees apply</p>
          <div className="flex gap-10 bg-white rounded-full p-3 font-bold text-black">
            <span className="flex items-center gap-3">
              <MapPin />
              <input
                placeholder="Enter delivery address"
                className="focus:outline-none"
              />
            </span>
            <ArrowRight className="bg-red-500 text-white p-2 w-8 h-8 rounded-full" />
          </div>
          <div className="bg-white flex rounded-full px-3 py-1 gap-2 text-xs items-center font-bold">
            <span className="flex gap-2 items-center">
              <User className="text-black w-4" />
              <p>Sign in for saved address</p>
            </span>
          </div>
        </div>
      </header>
      <section className="p-20 flex items-center justify-center gas-30">
        <div className="text-center flex flex-col items-center w-50">
          <img src="ScootScoot.svg" />
          <h1 className="font-bold text-3xl">Become a Dasher</h1>
          <p className="font-semibold">As a delivery driver, make money and work on your schedule. Sign up in </p>
          <a href="#" className="text-red-400 flex items-center">Start earning<ArrowRight /></a>
        </div>
        <div className="text-center flex flex-col items-center w-50">
          <img src="ScootScoot.svg" />
          <h1 className="font-bold text-3xl">Become a Merchant</h1>
          <p className="font-semibold">Attract new customers and grow sales,starting with 0% commission </p>
          <a href="#" className="text-red-400 flex items-center">Start earning <ArrowRight /></a>
        </div>
        <div className="text-center flex flex-col items-center w-50">
          <img src="ScootScoot.svg" />
          <h1 className="font-bold text-3xl">Become a Merchant</h1>
          <p className="font-semibold">Attract new customers and grow sales,starting with 0% commission </p>
          <a href="#" className="text-red-400 flex items-center">Start earning <ArrowRight /></a>
        </div>
      </section>
      <section className="flex items-center justify-center px-40 py-20 gap-5">
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">Everything you crave, delievred.</h1>
          <p className="font-bold">your favorite local restaurants</p>
          <p className="text-sm">
            Get a slice of pizza or the whole pie delievred,or pick up house lo
            main  from the chinese takeout spot you've been meaning to try.
          </p>
          <button className="bg-red-500 rounded-full p-2 w-40 text-white">Find Restaurant</button>
        </div>
        <img className="w-[40vw]absolute " src="download_the_app_desktop.png" />
      </section>
      <section className="flex items-center gap-5 justify-center px-20 bg-red-500/10 p-10">
        <img src="dashpass_desktop.avif" />
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">DashPass is delivery for less</h1>
          <p>
            Members get a $0 delivery fee on DashPass orders, 5% back on pickup
            orders, and so much more. Plus, it's free for 30 days.
          </p>
          <button className="bg-red-500 rounded-full w-40 p-3 text-white">
            Get DashPass
          </button>
        </div>
      </section>
      <section
        style={{ backgroundImage: "url('grocery_desktop.png" }}
        className="h-[80vh] w-full bg-center bg-cover flex justify-center items-center"
      >
        <div className="text-white bg-black/30 h-full w-full space-y-3 items-center justify-center flex flex-col text-center">
          <h1 className="font-bold text-4xl">
            Get Grocery and <br />Convenience store <br />essentials
          </h1>
          <p className="font-bold text-lg">Grocery delivery, exactly how you want it.</p>
          <p className="font-semibold">
            Shop from home and fill your cart with fresh produce, frozen
            entrees, deli <br />delights and more.
          </p>
          <button className="bg-red-500 p-2 w-40 rounded-full">Shop Groceries</button>
        </div>
      </section>
      <section className="flex items-center justify-center px-40 py-20 gap-5">
        <div className="space-y-3">
          <h1 className="font-bold text-4xl">Convenience stores at your doorstep</h1>
          <p className="font-bold">your favorite local restaurants</p>
          <p className="text-sm">
            Get a slice of pizza or the whole pie delievred,or pick up house lo
            main  from the chinese takeout spot you've been meaning to try.
          </p>
          <button className="bg-red-500 rounded-full p-2 w-40 text-white">Shop beauty</button>
        </div>
        <img src="convenience_desktop.avif" />
      </section>
      <section className="bg-red-500/10 flex flex-col justify-center items-center p-10 gap-10 text-center">
        <h1 className="text-3xl font-bold">
          Helping you with to-dos and <br />
          gifting
        </h1>
        <div className="gap-5 flex grid-cols-2 grid">
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="beauty_desktop.avif" className="w-120" />
            <h1 className="text-4xl font-bold">
              Beauty essentials from top <br />
              brands
            </h1>
            <p className="text-md scale-90">
              Get all your beauty and self-care needs delivered at home or
              on-the-go
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="flowers_desktop.avif" className="w-120" />
            <h1 className="text-4xl font-bold">
              Beauty essentials from top <br />
              brands
            </h1>
            <p className="text-md scale-90">
              Get all your beauty and self-care needs delivered at home or
              on-the-go
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="alcohol_desktop.avif" className="w-120" />
            <h1 className="text-4xl font-bold">Restock the minibar</h1>
            <p className="text-md scale-90">
              Hosting a get-together or need or need a special cocktail
              ingredient? Get liquor, beer, mixers, champagne and wine delivered
              fast.*
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Shop Beauty
            </button>
            <p className="text-sm">*Must be 21+. Enjoy responsibly.</p>
          </span>
          <span className="flex flex-col justify-center items-center space-y-3">
            <img src="pet_supplies_desktop.avif" className="w-120" />
            <h1 className="text-4xl font-bold">
              What your pets need, <br />and want
            </h1>
            <p className="text-md scale-90">
              Finally, something cat people and dog people agree on — pet
              supplies delivery. Shop pet food, chew toys, and even costumes.
            </p>
            <button className="text-white font-semibold bg-red-500 p-2 rounded-full w-35">
              Get pet supplies
            </button>
          </span>
        </div>
      </section>
      <section className="px-20 flex flex-col justify-center items-center space-y-10">
        <h1 className="text-3xl font-bold p-5 gap-10">
          Unlocking opportunity for Dashers and businesses
        </h1>
        <div className="flex gap-5 items-center">
          <span className="space-y-3">
            <h1 className="text-2xl font-bold">Sign up to dash and get paid</h1>
            <p>
              Deliver with the #1 Food and Drink App in the U.S. As a delivery
              driver, you'll make money and work on your schedule. Sign up in
              minutes.
            </p>
            <button className="bg-red-500 p-2 w-40 rounded-full text-white">
              Become a Dasher
            </button>
          </span>
          <img src="become_a_dasher_desktop.avif" className="w-120" />
        </div>
      </section>
      <section className="bg-red-500/10 p-15 flex gap-5 justify-center items-center">
        <img src="work_with_doordash_desktop.avif" className="w-120" />
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">
            Grow your business with DoorDash
          </h1>
          <p>
            Businesses large and small partner with DoorDash to reach new
            customers, increase order volume, and drive more sales.
          </p>
          <button className="text-white bg-red-500 p-2 w-40 rounded-full">Become a Patner</button>
        </div>
      </section>
      <section className="p-4 flex justify-center items-center flex-col ">
        <div className="flex flex-col space-y-5">
          <h1 className="front-extrabold text-4xl text-center">Get more from your neighborhood</h1>
          <span className="flex gap-5 ">
            <p className="border-b-2 border-black w-80 text-center">Top Cities</p>
            <p className="border-b-2 border-gray-500/30 w-80 text-center">Top Cuisines</p>
            <p className="border-b-2 border-gray-500/30 w-80 text-center">Top Chains</p>

          </span>
          <div className="flex gap-25 ">
            <span className="grad grad-cols-4 px-8 space-y-5">
              <p className="hover:underline">New York</p>
              <p className="hover:underline">Houston</p>
              <p className="hover:underline">San Francisco</p>
              <p className="hover:underline">Vancouver</p>
            </span>
            <span className="grad grad-col-4 px-8 space-y-5">
              <p className="hover:underline">Toronto</p>
              <p className="hover:underline">San Diego</p>
              <p className="hover:underline">Atlanta</p>
              <p className="hover:underline">San Antonio</p>
            </span>
            <span className="grad grad-col-4 px-8 space-y-5">
              <p className="hover:underline">Chicago</p>
              <p className="hover:underline">Las Vegas</p>
              <p className="hover:underline">Queens</p>
              <p className="hover:underline">Brooklyn</p>
            </span>
            <span className="grad grad-col-4 px-8 space-y-5">
              <p className="hover:underline">Miami</p>
              <p className="hover:underline">Chicaco</p>
              <p className="hover:underline">san Francisco</p>
            </span>
          </div>
          <p className="front-bold text-1xl text-center">See More</p>

        </div>
      </section>
      <footer className="bg-black/90 p-3 text-white px-9"> 
        <div className="flex flex-col gap-3 px-8">
          <h1 className="font-bold">Popular Categories</h1>
          <div className="px-10 flex flex-cols-2 gap-20">
          <span className=" gap-3 text-sm">
            <p className="hover:underline">Alcohol Australia</p>
            <p className="hover:underline">Alcohol Delivery Australia</p>
            <p className="hover:underline">Aldi Australia</p>
            <p className="hover:underline">Battle Of The Brands</p>
            <p className="hover:underline">Beauty Stores</p>
            <p className="hover:underline">Beauty Supply</p>
            <p className="hover:underline">Catering Near Me</p>
            <p className="hover:underline">Chips Ahoy Big Cookie</p>
            <p className="hover:underline">Convenience Stores Canada</p>
            <p className="hover:underline">Dashmart Near Me</p>
          </span>
          <span className=" gap-3 text-sm">
            <p className="hover:underline">Deck The Doorstep</p>
            <p className="hover:underline">Diageo Holiday</p>
            <p className="hover:underline">Drugstores Canada</p>
            <p className="hover:underline">Flower Delivery</p>
            <p className="hover:underline">Game Day</p>
            <p className="hover:underline">Grocery Delivery Canada</p>
            <p className="hover:underline">Grocery Retail Convenience</p>
            <p className="hover:underline">Haleon Well Within Reach</p>
            <p className="hover:underline">Halloween</p>
            <p className="hover:underline">Holiday Hosting</p>
            <p className="hover:underline">Hsa Bank</p>


          </span>
          <span className="gap-3 text-sm">
            <p className="hover:underline">Hsa Fsa Store</p>
            <p className="hover:underline">Large Group Orders</p>
            <p className="hover:underline">Local Eats Deserve Pepsi</p>
            <p className="hover:underline">Make It Date Night</p>
            <p className="hover:underline">Medicine Delivery</p>
            <p className="hover:underline">Mothers Day</p>
            <p className="hover:underline">New Years Eve</p>
            <p className="hover:underline">Pepsi</p>
            <p className="hover:underline">Pet Store Near Me</p>
            <p className="hover:underline">Pickleball</p>
            <p className="hover:underline">Play For An Ultra</p>

          </span>
          <span className="gap-3 text-sm">
            <p className="hover:underline">Procter Gamble</p>
            <p className="hover:underline">Retail Stores Near Me</p>
            <p className="hover:underline">Seasonal Holidays</p>
            <p className="hover:underline">Snap Ebt</p>
            <p className="hover:underline">Super Bowl</p>
            <p className="hover:underline">Thanksgiving</p>
            <p className="hover:underline">Valentines Day</p>
            <p className="hover:underline">Winter Holidays</p>
          </span>

        </div>
        </div>
        <div className="flex flex-col-3 gap-5 pt-16 ">
          <span className="flex gap-5 gap-20">
            <span className="gap-3 text-sm flex flex-col gap-3">
            <h1 className="font-bold">Popular Categories</h1>
           <span><p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> </span>

          </span>
          <span className="gap-3 text-sm flex flex-col gap-3">
          <h1 className="font-bold">Popular Categories</h1>
           <span><p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> 
           <p className="hover:underline"></p> </span>
          </span>
          <span className="gap-3 text-sm flex flex-col gap-3">
           <h1 className="font-bold">Popular Categories</h1>
           <span><p className="hover:underline">HELLLO </p> 
           <p className="hover:underline">HELLO</p> 
           <p className="hover:underline">HELLO</p> </span>
          </span>
          </span>
        </div>


      </footer>



    </main>
  );
}