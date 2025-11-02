<?php
date_default_timezone_set('Asia/Jakarta');

class HomeController extends Controller {
    private $model_items;

    public function __construct() {
    $this->model_items = $this->model('Model_item');
    }
    public function index() {
        $this->view("home/index");
    }

    public function get_items() {
        $items = $this->model_items->get_items();
        echo json_encode($items);
    }

    public function add_item() {
        header('Content-Type: application/json');
        $judul = $_POST["judul"];
        $deskripsi = $_POST["deskripsi"];
        $level = $_POST["prioritas"];
        $items = $this->model_items->insert_item($judul, $deskripsi, $level);
        $response = [
            "status"=> $items ? "success" : "error",
            "judul " => $judul,
            "level"=> $level,
            "deskripsi"=> $deskripsi,
        ];
        

        echo json_encode($response);
    }   

    public function update_is_done() {
        header('Content-Type: application/json');
        $data = json_decode(file_get_contents('php://input'), true);
        $id = (int) $data["id"];
        $status = (int) $data["status"];
        $done_at = $status === 1 ? date('Y-m-d H:i:s') : NULL;
        $items = $this->model_items->update_item($id, $status, $done_at);

        $response = [
            "success" => $items ? true : false,
        ];

        echo json_encode($response);
    }

    public function delete_item() {
        $result = $this->model_items->delete_item(1, 24);
        $response = [
            'success' => $result > 0 ? true : false,
            'message' => $result > 0 ? 'Item Delete':'tidak ada item',
        ];
        
        header('Content-Type: application/json');
        echo json_encode($response);
    }
}