import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const PostsContext = createContext();

export function PostsProvider({ children }) {
    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem("posts");
        if (savedPosts) {
            return JSON.parse(savedPosts);
        }
        return [
            {
                id: 1,
                author: 'Andrey',
                title: 'Мой новый пост',
                text: "Это новый пост и тут текста много очень"
            },
        ];
    });

    useEffect(() => {
        console.log("Количество постов", posts.length);
        localStorage.setItem("posts", JSON.stringify(posts))
    }, [posts]
    );

    return (
        <PostsContext.Provider value={{posts, setPosts}}>
            {children}
        </PostsContext.Provider>
    );
}
export function usePosts() {
    return useContext(PostsContext);
}
