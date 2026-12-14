import { useState } from "react";
import Actions from "./Actions";

function Post({ author, title, text, onDelete, onEdit, id }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(title);
    const [editedText, setEditedText] = useState(text);

    function handleSave(event) {
        event.preventDefault();
        if (!editedTitle.trim() || !editedText.trim()) return;

        onEdit(id, editedTitle, editedText);
        setIsEditing(false);
    }

    function handleCancel() {
        setEditedTitle(title);
        setEditedText(text);
        setIsEditing(false);
    }

    return (
        <div>
            <article className="post">
                {isEditing ? (
                    <form className="post-edit-form" onSubmit={handleSave}>
                        <input
                            type="text"
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            placeholder="Заголовок"
                        />
                        <textarea
                            value={editedText}
                            onChange={(e) => setEditedText(e.target.value)}
                            placeholder="Текст поста"
                        />
                        <div className="post-controls">
                            <button type="submit" className="save-button">
                                Сохранить
                            </button>
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={handleCancel}
                            >
                                Отмена
                            </button>
                        </div>
                    </form>
                ) : (
                    <>
                        <div className="post-header">
                            <h2>{title}</h2>
                            <div className="post-controls">
                                {onEdit && (
                                    <button
                                        className="edit-button"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        Редактировать
                                    </button>
                                )}
                                {onDelete && (
                                    <button
                                        className="delete-button"
                                        onClick={() => onDelete(id)}
                                    >
                                        Удалить
                                    </button>
                                )}
                            </div>
                        </div>
                        <p className="post-text">{text}</p>
                        <p className="post-author">Автор: {author}</p>

                        <Actions />
                    </>
                )}
            </article>
        </div>
    );
}

export default Post;
