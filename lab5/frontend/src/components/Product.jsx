const Product = ({ price, thumbnail, rating, title, category }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="bg-slate-50 h-56 flex items-center justify-center p-5">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <span className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">
          {category}
        </span>

        <h2 className="text-lg font-bold text-slate-800 mt-2 line-clamp-1">
          {title}
        </h2>

        <div className="flex items-center justify-between mt-4">
          <p className="text-2xl font-bold text-slate-900">${price}</p>

          <div className="flex items-center gap-1 text-amber-500">
            <span>★</span>
            <span className="text-sm font-semibold text-slate-600">
              {rating}
            </span>
          </div>
        </div>

        <button className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors">
          View Product
        </button>
      </div>
    </div>
  );
};

export default Product;
