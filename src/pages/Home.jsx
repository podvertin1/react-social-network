import { useState } from "react";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";

function Home() {
    const { posts } = usePosts();
    const [search, setSearch] = useState("");

    const filteredPosts = posts.filter(
        (post) =>
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.text.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section>
            <h1>Лента публикаций</h1>

            <div className="feed-search">
                <input
                    type="text"
                    placeholder="Поиск по заголовку или тексту поста..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                    <button
                        type="button"
                        className="clear-search-btn"
                        onClick={() => setSearch("")}
                    >
                        Очистить
                    </button>
                )}
            </div>

            {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                    <Post
                        key={post.id}
                        id={post.id}
                        author={post.author}
                        title={post.title}
                        text={post.text}
                    />
                ))
            ) : (
                <p className="empty-message">По вашему запросу постов не найдено</p>
            )}
        </section>
    );
}

export default Home;
