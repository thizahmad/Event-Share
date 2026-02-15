// import React from 'react';
// import { Card, CardActions, CardContent, CardMedia, Button, Typography } from '@material-ui/core/';
// import ThumbUpAltIcon from '@material-ui/icons/ThumbUpAlt';
// import DeleteIcon from '@material-ui/icons/Delete';
// import MoreHorizIcon from '@material-ui/icons/MoreHoriz';
// import moment from 'moment';
// import { useDispatch } from 'react-redux';

// import { likePost, deletePost } from '../../../action/posts';
// import useStyles from './styles';

// const Post = ({ post, setCurrentId }) => {
//   const dispatch = useDispatch();
//   const classes = useStyles();

//   return (
//     <Card className={classes.card}>
//       <CardMedia className={classes.media} image={post.selectedFile || 'https://user-images.githubusercontent.com/194400/49531010-48dad180-f8b1-11e8-8d89-1e61320e1d82.png'} title={post.title} />
//       <div className={classes.overlay}>
//         <Typography variant="h6">{post.creator}</Typography>
//         <Typography variant="body2">{moment(post.createdAt).fromNow()}</Typography>
//       </div>
//       <div className={classes.overlay2}>
//         <Button style={{ color: 'white' }} size="small" onClick={() => setCurrentId(post._id)}><MoreHorizIcon fontSize="default" /></Button>
//       </div>
//       <div className={classes.details}>
//         <Typography variant="body2" color="textSecondary" component="h2">{post.tags.map((tag) => `#${tag} `)}</Typography>
//       </div>
//       <Typography className={classes.title} gutterBottom variant="h5" component="h2">{post.title}</Typography>
//       <CardContent>
//         <Typography variant="body2" color="textSecondary" component="p">{post.message}</Typography>
//       </CardContent>
//       <CardActions className={classes.cardActions}>
//         <Button size="small" color="primary" onClick={() => dispatch(likePost(post._id))}><ThumbUpAltIcon fontSize="small" /> Like {post.likeCount} </Button>
//         <Button size="small" color="primary" onClick={() => dispatch(deletePost(post._id))}><DeleteIcon fontSize="small" /> Delete</Button>
//       </CardActions>
//     </Card>
//   );
// };

// export default Post;
import React from 'react';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { FaThumbsUp, FaTrash, FaEllipsisH } from 'react-icons/fa';

import { likePost, deletePost } from '../../../action/posts';

const Post = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();

  return (
    <div className="relative bg-white rounded-xl shadow-md flex flex-col h-full overflow-hidden">
      
      {/* Image */}
      <div
        className="w-full pt-[56.25%] bg-center bg-cover relative"
        style={{
          backgroundImage: `url(${
            post.selectedFile ||
            'https://user-images.githubusercontent.com/194400/49531010-48dad180-f8b1-11e8-8d89-1e61320e1d82.png'
          })`,
        }}
      />

      {/* Overlay Left */}
      <div className="absolute top-4 left-4 text-white">
        <h2 className="text-lg font-semibold">{post.creator}</h2>
        <p className="text-sm">{moment(post.createdAt).fromNow()}</p>
      </div>

      {/* Overlay Right */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setCurrentId(post._id)}
          className="text-white"
        >
          <FaEllipsisH />
        </button>
      </div>

      {/* Tags */}
      <div className="px-4 mt-4 text-gray-500 text-sm">
        {post.tags.map((tag) => `#${tag} `)}
      </div>

      {/* Title */}
      <h2 className="px-4 text-xl font-semibold mt-2">
        {post.title}
      </h2>

      {/* Message */}
      <p className="px-4 text-gray-600 mt-2 flex-grow">
        {post.message}
      </p>

      {/* Actions */}
      <div className="flex justify-between items-center px-4 py-2">
        <button
          onClick={() => dispatch(likePost(post._id))}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
        >
          <FaThumbsUp className="text-sm" />
          <span>Like {post.likeCount}</span>
        </button>

        <button
          onClick={() => dispatch(deletePost(post._id))}
          className="flex items-center gap-1 text-red-500 hover:text-red-700"
        >
          <FaTrash className="text-sm" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default Post;
