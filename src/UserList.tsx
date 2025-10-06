type User = {
   id: number;
   name: string;
};

type UserListProps = {
    users : User[];
};

const UserList: React.FC<UserListProps> = ({users}) => {
    return(
        <ul>
           {users.map(u => (
        <li key={u.id}>{u.name}</li>
        ))}
        </ul>
    );
};

export default UserList;