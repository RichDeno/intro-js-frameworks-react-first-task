export default function ProfileCard({ name, image, description }) {
    return (
        <article className="card">
            <img className="avatar" src= {image} alt= {`${name}'s avatar`} />
            <h2>{name}</h2>
            <p className="description">{description}</p>
            <button className="button">Follow</button>
        </article>
    );
}