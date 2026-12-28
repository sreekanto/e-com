import Portal from "../Portal";

const Loader = () => {
  return (
    <>
      <Portal>
        <div className="flex flex-col items-center justify-center bg-gray-50 gap-3 fixed h-full  w-full inset-0">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900"></div>
          <p className="text-sm font-medium text-gray-700">Loading...</p>
        </div>
      </Portal>
    </>
  );
};

export default Loader;
