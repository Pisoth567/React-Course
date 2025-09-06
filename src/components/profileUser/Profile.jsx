const Profile = (props) => {
  const { name, position, id, getId } = props;
  return (
    <article>
        <h2>{name}</h2>
        <h2>{position}</h2>
        <button onClick={ () => getId(id)}>Click</button>
    </article>
  );
};

export default Profile;
