 
 
 


const Player = ({ player }) => {
    const { name, profile_pic, country, hand_role, price } = player;
    return (
        <div className="border p-3 rounded mb-3 flex items-center gap-4">
            <img src={profile_pic} alt={name} width={48} height={48} className="rounded-full" />
            <div>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Country:</strong> {country}</p>
                <p><strong>Type:</strong> {hand_role}</p>
                <p><strong>Price:</strong> ${price}</p>
            </div>
        </div>
    );
};

export default Player;