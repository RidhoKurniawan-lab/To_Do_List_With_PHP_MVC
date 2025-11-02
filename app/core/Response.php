<?php
class Response{
    public static function json($data = [], $status = ['ok'], $message = ""){
        header("Content-Type: application/json");
        echo json_encode([
            "status"=> $status,
            "message"=> $message,
            "data" => $data
        ]);
        exit;
    }

    public static function error($massage = "Terjadi Kesalahan", $code = 500){
        http_response_code($code);
        self::json([], "error",$massage);
    }
}