import { useState } from "react";
import { useUser } from "../context/UserContext";

function Settings() {
    const { userName, setUserName, avatar, setAvatar } = useUser();
    const [error, setError] = useState("");

    function handleAvatarChange(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Можно загружать только изображения");
            return;
        }

        if (file.size > 1024 * 1024) {
            setError("Размер файла не должен превышать 1 МБ");
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setAvatar(reader.result);
            setError("");
        };
        reader.readAsDataURL(file);
    }

    function removeAvatar() {
        setAvatar("");
        setError("");
    }

    return (
        <section className="page">
            <h1>Настройки профиля</h1>

            <div className="settings-group">
                <label htmlFor="username-input">Имя пользователя</label>
                <input
                    id="username-input"
                    type="text"
                    value={userName}
                    onChange={(event) => setUserName(event.target.value)}
                    placeholder="Введите имя"
                />
            </div>

            <div className="settings-avatar">
                {avatar ? (
                    <img src={avatar} alt="Аватар" className="avatar-preview" />
                ) : (
                    <div className="avatar-placeholder">
                        {userName.charAt(0).toUpperCase() || "?"}
                    </div>
                )}

                <div className="avatar-controls">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                    />
                    {avatar && (
                        <button type="button" onClick={removeAvatar}>
                            Удалить аватар
                        </button>
                    )}
                    {error && <p className="form-error">{error}</p>}
                </div>
            </div>
        </section>
    );
}

export default Settings;
