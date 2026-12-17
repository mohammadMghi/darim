<?php

namespace App\Enums;


enum RequestTagsEnum: string
{
    case FORCE = 'force';
    case URGENT = 'urgent';
    case NEED_PROPOSAL = 'need_proposal';
    case NEED_REQUESTER_VISIT = 'need_requester_visit';
    case NEED_PROPOSAL_VISIT = 'need_proposal_visit';
}