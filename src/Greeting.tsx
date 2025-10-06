
type GreetingProps = {
    name : string;
    age? : number;
};

const Greeting: React.FC<GreetingProps> = ({name, age}) => {
    return(
        <div>
            <h2> Hello, {name}!</h2>
            {age && <p>Age: {age}</p>}
        </div>
    );
};

export default Greeting;