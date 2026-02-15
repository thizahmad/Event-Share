// import React, { useState, useEffect } from 'react';
// import { Container, AppBar, Typography, Grow, Grid } from '@material-ui/core';
// import { useDispatch } from 'react-redux';

// import Posts from './components/Posts/Posts';
// import Form from './components/Form/Form';
// import { getPosts } from './action/posts';
// import useStyles from './styles';
// import memories from './images/memories.png';

// const App = () => {
//   const [currentId, setCurrentId] = useState(0);
//   const dispatch = useDispatch();
//   const classes = useStyles();

//   useEffect(() => {
//     dispatch(getPosts());
//   }, [currentId, dispatch]);

//   return (
//     <Container maxWidth="lg">
//       <AppBar className={classes.appBar} position="static" color="inherit">
//         <Typography className={classes.heading} variant="h2" align="center">Memories</Typography>
//         <img className={classes.image} src={memories} alt="icon" height="60" />
//       </AppBar>
//       <Grow in>
//         <Container>
//           <Grid container justify="space-between" alignItems="stretch" spacing={3}>
//             <Grid item xs={12} sm={7}>
//               <Posts setCurrentId={setCurrentId} />
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Form currentId={currentId} setCurrentId={setCurrentId} />
//             </Grid>
//           </Grid>
//         </Container>
//       </Grow>
//     </Container>
//   );
// };

// export default App;
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import Posts from './components/Posts/Posts';
import Form from './components/Form/Form';
import { getPosts } from './action/posts';
import memories from './images/memories.png';

const App = () => {
  const [currentId, setCurrentId] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPosts());
  }, [currentId, dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4">

      {/* Header */}
      <div className="flex items-center justify-center gap-4 my-8 bg-white rounded-xl shadow-md py-4">
        <h1 className="text-4xl font-bold text-blue-500">
          Memories
        </h1>
        <img src={memories} alt="icon" className="h-14" />
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* Posts Section */}
        <div className="md:col-span-8">
          <Posts setCurrentId={setCurrentId} />
        </div>

        {/* Form Section */}
        <div className="md:col-span-4">
          <Form
            currentId={currentId}
            setCurrentId={setCurrentId}
          />
        </div>

      </div>

    </div>
  );
};

export default App;
