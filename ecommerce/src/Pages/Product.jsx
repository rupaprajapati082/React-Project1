

const Product = () => {
  
  return (
    <>
      <section className="w-full h-screen flex items-center justify-center p-24">
        {/* image  */}
        <div className="w-1/2 relative flex items-center justify-center ">
          <img src="" alt="image" />
          <div className="bg-[#6f4518]/30 w-140 h-140 rounded-full absolute  -z-10"></div>
        </div>
        {/* contant */}
        <div className="w-1/2 p-6">
          <h1 className="text-7xl font-extrabold pt-4">Producat Title</h1>
          <h2 className="text-2xl font-bold text-[#6f4519]/30 pb-6">
            Product Category
          </h2>
          <p className="text-6xl font-bold py-6">$ 150</p>
          <p className="text-2xl py-8 ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui ut sapiente possimus tempore repellat corporis. Quisquam, tempora. Aperiam, officiis ducimus.</p>
          <div className="flex items-center justify-center gap-24">
            <button className="bg-white/15 text-[#6f4518] border border-[#6f4518] active:scale-95 hover:text-[#6f4518] transition-all duration-300 hover:bg-white/10 w-1/2 px-6 py-3 text-xl font-semibold rounded-md">
              Add to Bag
            </button>
            <button className="bg-white/15 text-[#6f4518] border border-[#6f4518] active:scale-95 hover:text-[#6f4518] transition-all duration-300 hover:bg-white/10 w-1/2 px-6 py-3 text-xl font-semibold rounded-md">
              Favourite
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Product;
