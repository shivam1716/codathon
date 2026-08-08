import { useState } from "react";

const SubmissionForm = () => {

    const [github, setGithub] = useState("");

    const [linkedin, setLinkedin] = useState("");

    const submit = () => {

        alert("Submission Saved!");

    };

    return (

        <div className="rounded-2xl bg-white p-5 shadow">

            <h2 className="font-bold">

                Submit Proof

            </h2>

            <input

                className="mt-5 w-full rounded-lg border p-3"

                placeholder="GitHub Repository"

                value={github}

                onChange={(e)=>setGithub(e.target.value)}

            />

            <input

                className="mt-4 w-full rounded-lg border p-3"

                placeholder="LinkedIn Post"

                value={linkedin}

                onChange={(e)=>setLinkedin(e.target.value)}

            />

            <button

                onClick={submit}

                className="mt-5 w-full rounded-xl bg-indigo-600 py-3 text-white"

            >

                Submit

            </button>

        </div>

    );
};

export default SubmissionForm;