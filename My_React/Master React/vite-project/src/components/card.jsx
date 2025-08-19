const Card = ({name, stack, gender }) => {
    return(
        <div className="border-2 border-red-400 p-4">
            <h1>ID Card</h1>
            <div className="flex items-center gap-3">
                <p>name:</p>
                <p>{name}</p>
            </div>

            <div className="flex items-center gap-3">
                <p>stack:</p>
                <p>{stack}</p>
            </div>

            <div className="flex items-center gap-3">
                <p>Gender:</p>
                <p>{gender}</p>
            </div>
        </div>
    );
};



export default Card