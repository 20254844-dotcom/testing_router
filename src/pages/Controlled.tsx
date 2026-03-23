import { useState } from "react"

interface FeedbackData {
name: string;
course: string;
feedback: string;
}

function Controlled() {
    const [name, setName] = useState<string>("");
    const [course, setCourse] = useState<string>("");
    const [feedback, setFeedback] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

    const handleControlledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data: FeedbackData = {
            name,
            course,
            feedback
        };
        setSubmittedData(data);
        setName("");
        setCourse("");
        setFeedback("");
    };
    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>
            <h2>Controlled Form</h2>
            <form onSubmit={handleControlledSubmit}>
                <div>
                    <label>Name:</label><br />
                    <input
                        type="text"
                        value={name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setName(e.target.value)
                        }
                    />
                </div>
                <br />
                <div>
                    <label>Course:</label><br />
                    <input
                        type="text"
                        value={course}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setCourse(e.target.value)
                        }
                    />
                </div>
                <br />
                <div>
                    <label>Feedback:</label><br />
                    <textarea
                        value={feedback}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                            setFeedback(e.target.value)
                        }
                    />
                </div>
                <br />
                <button type="submit">
                    Submit Controlled Form
                </button>
            </form>
            {submittedData && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Submitted Feedback</h3>
                    <p><strong>Name:</strong> {submittedData.name}</p>
                    <p><strong>Course:</strong> {submittedData.course}</p>
                    <p><strong>Feedback:</strong> {submittedData.feedback}</p>
                </div>
            )}
            <hr style={{ margin: "40px 0" }} />
        </div>
    )
}
export default Controlled




