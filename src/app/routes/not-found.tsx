const NotFoundRoute = () => {
  return (
    <div className="mt-52 flex flex-col items-center font-semibold">
      <h1>404 - Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <p>
        You can return to the <a href="/">home page</a> or check out our{' '}
        <a href="/favorites">favorites</a>.{' '}
      </p>
    </div>
  );
};

export default NotFoundRoute;
