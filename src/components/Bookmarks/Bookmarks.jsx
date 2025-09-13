
import PropTypes from 'prop-types'
import Bookmark from '../Bookmark/Bookmark'

const Bookmarks = ({bookmarks, readingTime}) => {
  return (
  <div className="md:w-1/3 bg-gray-300 ml-4 mt-2 pt-4">
    <div className="border-2 border-gray-600 rounded-lg p-3 mb-3">
      <h3 className="text-4xl text-center">
        Reading Time: {readingTime}
      </h3>
    </div>

    <div className="border-2 border-gray-400 rounded-lg p-1 mb-1">
      <h2 className="text-2xl text-center">
        Bookmarked Blogs: {bookmarks.length}
      </h2>
    </div>

    {bookmarks.map((bookmark, idx) => (
      <Bookmark key={idx} bookmark={bookmark}></Bookmark>
    ))}
  </div>
)
}

Bookmarks.propTypes = {
    bookmarks: PropTypes.array,
    readingTime: PropTypes.number
}

export default Bookmarks