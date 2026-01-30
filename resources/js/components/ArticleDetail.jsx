import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [commentForm, setCommentForm] = useState({
        author_name: '',
        content: '',
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchArticle();
    }, [id]);

    const fetchArticle = async () => {
        try {
            const response = await axios.get(`/api/articles/${id}`);
            setArticle(response.data);
        } catch (error) {
            console.error('Ошибка при загрузке статьи:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await axios.post(`/api/articles/${id}/comments`, commentForm);
            setCommentForm({ author_name: '', content: '' });
            fetchArticle(); // Обновляем статью с новым комментарием
        } catch (error) {
            console.error('Ошибка при добавлении комментария:', error);
            alert('Ошибка при добавлении комментария');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-gray-600">Загрузка...</div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">Статья не найдена</p>
                <Link to="/" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
                    Вернуться к списку статей
                </Link>
            </div>
        );
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <Link
                to="/"
                className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
            >
                ← Назад к списку статей
            </Link>

            <article className="bg-white rounded-lg shadow-md p-8 mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>
                <p className="text-sm text-gray-500 mb-6">
                    {new Date(article.created_at).toLocaleDateString('ru-RU', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </p>
                <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-wrap">{article.content}</p>
                </div>
            </article>

            <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Комментарии ({article.comments.length})
                </h2>

                {article.comments.length === 0 ? (
                    <p className="text-gray-600 mb-6">Пока нет комментариев</p>
                ) : (
                    <div className="space-y-4 mb-8">
                        {article.comments.map((comment) => (
                            <div
                                key={comment.id}
                                className="border-l-4 border-blue-500 pl-4 py-2"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-gray-900">
                                        {comment.author_name}
                                    </h3>
                                    <span className="text-xs text-gray-500">
                                        {new Date(comment.created_at).toLocaleDateString('ru-RU', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </span>
                                </div>
                                <p className="text-gray-700">{comment.content}</p>
                            </div>
                        ))}
                    </div>
                )}

                <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Добавить комментарий</h3>
                    <div>
                        <label
                            htmlFor="author_name"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Ваше имя
                        </label>
                        <input
                            type="text"
                            id="author_name"
                            required
                            value={commentForm.author_name}
                            onChange={(e) =>
                                setCommentForm({ ...commentForm, author_name: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Введите ваше имя"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="content"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Комментарий
                        </label>
                        <textarea
                            id="content"
                            required
                            rows="4"
                            value={commentForm.content}
                            onChange={(e) =>
                                setCommentForm({ ...commentForm, content: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Введите ваш комментарий"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? 'Отправка...' : 'Отправить комментарий'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ArticleDetail;

