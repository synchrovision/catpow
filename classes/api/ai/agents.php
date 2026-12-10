<?php
namespace Catpow\api\ai;
use Catpow\AI\Agent;
/**
* サイトに定義されているAI agentを取得
*/

class agents extends \Catpow\api{
	public static 
		$method=false,
		$check_nonce=false;
	public static function call($req,$res){
		$res->set_data(Agent::get_agents());
	}
}