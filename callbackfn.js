function divide(a,b,callback) {
  let c=a/b;
  callback(c);
};
function display(c) {
    console.log(c);
}
divide(199,9,display);