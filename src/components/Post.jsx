const names = ['Michele', 'Sara'];

function Post() {
  
  // eslint-disable-next-line react-hooks/purity
  const randomName = Math.random() > 0.5 ? names[0] : names[1];

  return (
    <div>
      <p>{randomName}</p>
      <p>React.js is awesome!</p>
    </div>
  );
}

export default Post;
