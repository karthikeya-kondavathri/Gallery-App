// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, onClickThumbnail} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails

  const onClickImage = () => {
    onClickThumbnail(id)
  }

  const activeClass = isActive ? 'active' : ''

  return (
    <>
      <li className="thumbnail-item">
        <button
          type="button"
          className="thumbnail-button"
          onClick={onClickImage}
        >
          <img
            src={thumbnailUrl}
            alt={thumbnailAltText}
            className={`thumbnail-image ${activeClass}`}
          />
        </button>
      </li>
    </>
  )
}

export default ThumbnailItem
