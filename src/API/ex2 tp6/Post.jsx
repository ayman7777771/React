export default function Post({ post }) {
  return (
    <div className="p-4 border border-black my-2">
      <h4>Titre: {post.title}</h4>
      <p>{post.body} </p>
          </div>
  );
}
