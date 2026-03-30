import React from 'react'
import { Link } from 'react-router';

const NotFoundPage = () => {
    const styles = {
        container: {
            textAlign: 'center',
            padding: '80px 20px',
            color: '#fff',
        },
        title: {
            fontSize: '72px',
            marginBottom: '20px',
        },
        message: {
            fontSize: '18px',
            marginBottom: '30px',
        },
        link: {
            textDecoration: 'none',
            color: '#007bff',
            fontWeight: 'bold',
        },
    };
    return (
        <div style={ styles.container }>
            <h1 style={ styles.container }>404</h1>
            <p style={ styles.message }>This Page Doesn't Exist</p>
            <Link to="/" style={ styles.link } >Go back to HomePage</Link>
        </div>
    )
}

export default NotFoundPage