const SummaryCard = ({ title, value, color }) => {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 
      bg-white/70 dark:bg-white/10 
      backdrop-blur-xl 
      border border-gray-200 dark:border-white/20 
      shadow-lg 
      hover:scale-[1.05] hover:shadow-2xl 
      transition duration-300 animate-fadeIn"
    >

      <div
        className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-30 ${color}`}
      />

      <div className="relative z-10">

        <h3 className="text-sm text-gray-600 dark:text-gray-400 tracking-wide">
          {title}
        </h3>

        <p className="text-3xl md:text-4xl font-bold mt-2 tracking-tight">
          ₹{value}
        </p>

      </div>

    </div>
  );
};

export default SummaryCard;