import "./profileCard.css"


interface ProfileCardProps {
    name: string;
    city: string;
    stack: string[];
    bio: string;
}
// declare module "*.css";

const ProfileCard = ({name, bio, city, stack}: ProfileCardProps) => {
    return (
        <>
            <div className='card'>
                <h2>{name}</h2>
                <p><strong>City:</strong>{city}</p>
                <p><strong>Stack:</strong> {stack.join(", ")}</p>
                <p className='bio'>{bio}</p>
            </div>
        </>
    );
};

export default ProfileCard;