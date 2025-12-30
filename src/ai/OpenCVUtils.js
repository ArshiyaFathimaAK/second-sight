export const processFrameEdges = (mat) => {
  cv.cvtColor(mat, mat, cv.COLOR_RGBA2GRAY);
  cv.Canny(mat, mat, 50, 100);
  return mat.data;
};
