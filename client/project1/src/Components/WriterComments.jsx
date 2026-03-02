import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { listComments } from '../Api/FetchApi';

function WriterComments({ id }) {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }

    const [show, setShow] = useState(false);

    const [comments, setSomments] = useState([])

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(() => {
        listComments(id, header).then((res) => {
            console.log(res.data);
            setSomments(res.data)

        })
    }, [])
    return (
        <div>

            <i onClick={handleShow} className="fa-regular fa-comment fa-2xl mt-4" style={{ color: "#000000", cursor: 'pointer' }}></i>
            <span>{comments.length}</span>


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Comments</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {
                        comments.length > 0 ?
                            comments.map((comment) => {
                                <div>
                                    <span>{comment.user.username}</span><br />
                                    <p>{comment.comment}</p>

                                </div>
                            })


                            : <h4>No comments</h4>
                    }

                </Modal.Body>
                <Modal.Footer>
                
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default WriterComments