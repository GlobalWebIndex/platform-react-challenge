const MainErrorFallback = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-4">
          Please try refreshing the page or come back later.
        </p>
      </div>
    </div>
  );
};

export default MainErrorFallback;
