const BackgroundElements = () => {
  return (
    <>
      <div className="absolute inset-0 bg-noise pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
    </>
  );
};

export default BackgroundElements;
