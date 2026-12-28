interface BannerTypes {
  info: {
    tag: string;
    title: string;
    desc: string;
  };
}
const Banner = ({ info }: BannerTypes) => {
  const { tag, title, desc } = info;
  return (
    <div className="w-full py-24 text-center bg-gray-50 rounded-xl shadow-sm my-8 lg:my-12">
      <div className="container">
        <span className="inline-block tracking-wide bg-blue-300 text-blue-950 uppercase mb-2 rounded-full px-3 py-1 text-xs font-medium">
          {tag}
        </span>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-blue-950/80">{desc}</p>
      </div>
    </div>
  );
};

export default Banner;
