import {
  createNewProductComment,
  getALlProductComments,
  editProductComment,
  deleteProductComment,
} from "../services/productCommentService";

const handleCreateNewProductComment = async (req, res) => {
  try {
    const response = await createNewProductComment(req.body);
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ errCode: 500, message: "Internal Server Error" });
  }
};


const handleGetALlProductComments = async (req, res) => {
  const response = await getALlProductComments();
  return res.status(200).json(response);
};

const handleEditProductComment = async (req, res) => {
  const response = await editProductComment(req.body);
  return res.status(200).json(response);
};

const handleDeleteProductComment = async (req, res) => {
  const response = await deleteProductComment(req.body.id);
  return res.status(200).json(response);
};

module.exports = {
  handleCreateNewProductComment,
  handleGetALlProductComments,
  handleEditProductComment,
  handleDeleteProductComment,
};
