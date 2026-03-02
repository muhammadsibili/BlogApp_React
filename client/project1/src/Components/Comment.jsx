import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { addComments, listComments, blogDetails } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import { addCommentContext } from '../ContextApi';


function Comment() {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }


    const id = sessionStorage.getItem("blogId")
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [comments, setComments] = useState([])

    const [count, setCount] = useState({})
    const { setAddCommentContext, addCommentContextData } = useContext(addCommentContext)


    useEffect(() => {
        listComments(id, header).then((res) => {
            console.log(res.data);
            setComments(res.data)

        })

        blogDetails(id, header).then((res) => {
            console.log(res.data);
            setCount(res.data);
        })
            .catch((err) => console.log(err));

    }, [addCommentContextData])

    const [newComment, setNewComment] = useState({
        comment: ""
    });

    const addComment = () => {
        addComments(id, newComment, header).then((res) => {
            console.log(res.data);
            setNewComment(res.data)
            toast("Comment Added successfully")
            handleClose()
            setAddCommentContext(res)


        }).catch((res) => {
            console.log(res.data);

        })

    }


    return (
        <div>
            <i onClick={handleShow} className="fa-regular fa-comment fa-2xl" style={{ color: "#000000", cursor: 'pointer' }}></i>
            <span>{count.comment_count}</span>

            <div>
                <Modal show={show} onHide={handleClose}>

                    <Modal.Body>{
                        comments.length > 0 ?
                            comments.map((comment) => (
                                <div>
                                    <span>{comment.user.username}</span><br />
                                    <p>{comment.comment}</p>
                                </div>

                            ))

                            : <h4>No Comments</h4>
                    }</Modal.Body>
                    <Modal.Footer>
                        <Form.Control as="textarea" placeholder="Leave a comment here" onChange={(e) => { setNewComment({ ...newComment, comment: e.target.value }) }} />

                        <Button variant="secondary" onClick={addComment}>
                            Send
                        </Button>
                        <Button variant="primary" onClick={handleClose}>
                            Close
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>


        </div>
    )
}

export default Comment