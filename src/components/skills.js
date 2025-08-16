
function Skills() {
    return(
        <section id="skills" className="container-fluid text-center bg-white">
        <div className="container">
            <h1 className="m-5 display-3 fw-bold text-primary">My Skills</h1>
            <div className="skills-card d-grid gap-3 text-dark fw-bold ">
                <div className="p-3 bg-success shadow-lg rounded text-white  display-6">HTML</div>
                <div className="p-3 bg-primary shadow-lg rounded text-white  display-6">CSS</div>
                <div className="p-3 bg-warning shadow-lg rounded text-white  display-6">JavaScript</div>
                <div className="p-3 bg-secondary shadow-lg rounded text-white display-6">React</div>
                <div className="p-3 bg-primary shadow-lg rounded text-white  display-6">Bootstrap</div>
                <div className="p-3 bg-warning shadow-lg rounded text-white display-6">C++</div>
                <div className="p-3 bg-info shadow-lg rounded text-white  display-6">Python</div>
                <div className="p-3 bg-success shadow-lg rounded text-white  display-6">Data Analytic</div>
            </div>
        </div>

        </section>
    );
} 

export default Skills;