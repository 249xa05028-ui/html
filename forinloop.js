let student = {
    name: "Kavya",
    age: 20,
    course: "JavaScript"
};

for(let key in student) {
    console.log(key, student[key]);
}