function Book(bookData){
    const {title, author, imgPath, id} = bookData
    return <article className='book'>
        <img src={imgPath} alt={title} />
        <h2>{title}</h2>
        <h4>{author}</h4>
        <span className="number">{`#${id}`}</span>
    </article>
}

export default Book