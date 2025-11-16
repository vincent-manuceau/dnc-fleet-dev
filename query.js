

/*async function graphqlQuery(query){
    const token = "**************";
    const response =  
    await fetch('https://api.flightlogger.net/graphql', {
        
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ query: query }),
    }) ;
    return response.json();
}*/



//export 
async function query(startQueryDate, endQueryDate){




const aircraftQuery = `{
  aircraft {
    nodes{
      callSign
    }
  }
}
`;


const maintenanceQuery = `{
  bookings(all:true, from: "2025-10-01", 
    to: "2025-10-31", subtypes: [MAINTENANCE], statuses: []) {
    nodes {
      ... on MaintenanceBooking {
       aircraft {
          callSign	
        }
        
        startsAt,
        endsAt
      }
      
    }
  }
}`;

const flightsQuery = `{
  flights(from: "2025-10-01", to: "2025-10-31", all: true) {
     nodes {
      aircraft {
        callSign
    	}
      offBlock,
      onBlock
    	primaryLog {
        durationSeconds, 
        startsAt,
        endsAt
      }      
    }
	}
}`;



const aircraftResponse = JSON.parse(`{
  "data": {
    "aircraft": {
      "nodes": [
        {
          "callSign": "EC-ICY"
        },
        {
          "callSign": "EC-NNI"
        },
        {
          "callSign": "EC-NNJ"
        },
        {
          "callSign": "EC-GZF"
        },
        {
          "callSign": "EC-KTO"
        },
        {
          "callSign": "EC-MYK"
        },
        {
          "callSign": "EC-MYL"
        },
        {
          "callSign": "A320"
        },
        {
          "callSign": "EC-MYJ"
        },
        {
          "callSign": "EC-HYA"
        },
        {
          "callSign": "ALSIM 1 LEAX"
        },
        {
          "callSign": "HA-OLI"
        },
        {
          "callSign": "HA-PMG"
        },
        {
          "callSign": "CJ1+"
        },
        {
          "callSign": "ALSIM 2 LEAX"
        },
        {
          "callSign": "EC-OJP"
        },
        {
          "callSign": "EC-OKA"
        },
        {
          "callSign": "EC-OKK"
        },
        {
          "callSign": "HA-JRB"
        },
        {
          "callSign": "EC-OKL"
        },
        {
          "callSign": "EC-OLM"
        },
        {
          "callSign": "EC-OLK"
        },
        {
          "callSign": "EC-OLL"
        },
        {
          "callSign": "EC-OMD"
        },
        {
          "callSign": "EC-OME"
        },
        {
          "callSign": "ALSIM LEGR"
        },
        {
          "callSign": "EC-OMF"
        },
        {
          "callSign": "EC-OMI"
        },
        {
          "callSign": "EC-OMJ"
        },
        {
          "callSign": "EC-OMH"
        },
        {
          "callSign": "EC-OKR"
        },
        {
          "callSign": "HA-BKB"
        },
        {
          "callSign": "HA-BKC"
        }
      ]
    }
  }
}`);


const maintenanceResponse = JSON.parse(`{
  "data": {
    "bookings": {
      "nodes": [
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM LEGR"
          },
          "startsAt": "2025-10-01T07:00:00Z",
          "endsAt": "2025-10-01T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLM"
          },
          "startsAt": "2025-10-01T08:35:00Z",
          "endsAt": "2025-10-02T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-ICY"
          },
          "startsAt": "2025-10-01T10:30:00Z",
          "endsAt": "2025-10-03T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMG"
          },
          "startsAt": "2025-10-01T13:00:00Z",
          "endsAt": "2025-10-02T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-JRB"
          },
          "startsAt": "2025-10-02T11:00:00Z",
          "endsAt": "2025-10-05T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKA"
          },
          "startsAt": "2025-10-02T14:50:00Z",
          "endsAt": "2025-10-03T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-NNJ"
          },
          "startsAt": "2025-10-04T04:00:00Z",
          "endsAt": "2025-10-10T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMD"
          },
          "startsAt": "2025-10-04T13:45:00Z",
          "endsAt": "2025-10-06T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-HYA"
          },
          "startsAt": "2025-10-04T17:00:00Z",
          "endsAt": "2025-10-14T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKR"
          },
          "startsAt": "2025-10-05T14:00:00Z",
          "endsAt": "2025-10-07T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLM"
          },
          "startsAt": "2025-10-06T10:00:00Z",
          "endsAt": "2025-10-06T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKK"
          },
          "startsAt": "2025-10-06T12:55:00Z",
          "endsAt": "2025-10-10T16:30:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-BKB"
          },
          "startsAt": "2025-10-06T13:00:00Z",
          "endsAt": "2025-10-17T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-BKC"
          },
          "startsAt": "2025-10-07T09:00:00Z",
          "endsAt": "2025-10-10T13:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM 1 LEAX"
          },
          "startsAt": "2025-10-07T09:30:00Z",
          "endsAt": "2025-10-07T11:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-MYL"
          },
          "startsAt": "2025-10-07T10:00:00Z",
          "endsAt": "2025-10-09T14:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMG"
          },
          "startsAt": "2025-10-07T13:00:00Z",
          "endsAt": "2025-10-08T15:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-MYJ"
          },
          "startsAt": "2025-10-07T17:30:00Z",
          "endsAt": "2025-10-08T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLK"
          },
          "startsAt": "2025-10-07T20:35:00Z",
          "endsAt": "2025-10-12T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLL"
          },
          "startsAt": "2025-10-08T13:00:00Z",
          "endsAt": "2025-10-10T07:30:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMI"
          },
          "startsAt": "2025-10-08T15:00:00Z",
          "endsAt": "2025-10-16T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKR"
          },
          "startsAt": "2025-10-08T17:55:00Z",
          "endsAt": "2025-10-10T16:30:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM LEGR"
          },
          "startsAt": "2025-10-09T05:30:00Z",
          "endsAt": "2025-10-09T06:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-MYL"
          },
          "startsAt": "2025-10-09T16:00:00Z",
          "endsAt": "2025-10-10T08:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKA"
          },
          "startsAt": "2025-10-10T09:00:00Z",
          "endsAt": "2025-10-10T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-NNI"
          },
          "startsAt": "2025-10-11T07:00:00Z",
          "endsAt": "2025-10-12T07:32:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMF"
          },
          "startsAt": "2025-10-11T11:00:00Z",
          "endsAt": "2025-10-12T14:42:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKK"
          },
          "startsAt": "2025-10-11T11:00:00Z",
          "endsAt": "2025-10-14T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLL"
          },
          "startsAt": "2025-10-11T17:00:00Z",
          "endsAt": "2025-10-12T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMG"
          },
          "startsAt": "2025-10-11T18:20:00Z",
          "endsAt": "2025-10-13T07:28:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMH"
          },
          "startsAt": "2025-10-12T12:00:00Z",
          "endsAt": "2025-10-13T14:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-MYL"
          },
          "startsAt": "2025-10-12T12:00:00Z",
          "endsAt": "2025-10-21T13:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-MYJ"
          },
          "startsAt": "2025-10-12T13:40:00Z",
          "endsAt": "2025-10-20T09:45:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-OLI"
          },
          "startsAt": "2025-10-13T13:25:00Z",
          "endsAt": "2025-10-14T11:10:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLL"
          },
          "startsAt": "2025-10-13T14:30:00Z",
          "endsAt": "2025-10-14T06:30:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKA"
          },
          "startsAt": "2025-10-14T02:20:00Z",
          "endsAt": "2025-10-15T18:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM 2 LEAX"
          },
          "startsAt": "2025-10-14T11:00:00Z",
          "endsAt": "2025-10-14T12:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMF"
          },
          "startsAt": "2025-10-14T13:00:00Z",
          "endsAt": "2025-10-16T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-OLI"
          },
          "startsAt": "2025-10-15T09:00:00Z",
          "endsAt": "2025-10-17T15:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM 1 LEAX"
          },
          "startsAt": "2025-10-15T10:05:00Z",
          "endsAt": "2025-10-15T10:55:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKA"
          },
          "startsAt": "2025-10-16T04:00:00Z",
          "endsAt": "2025-10-18T10:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "ALSIM 1 LEAX"
          },
          "startsAt": "2025-10-16T11:30:00Z",
          "endsAt": "2025-10-16T13:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OLM"
          },
          "startsAt": "2025-10-17T05:00:00Z",
          "endsAt": "2025-10-19T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "startsAt": "2025-10-17T05:00:00Z",
          "endsAt": "2025-10-17T08:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-JRB"
          },
          "startsAt": "2025-10-17T11:45:00Z",
          "endsAt": "2025-10-17T18:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OKA"
          },
          "startsAt": "2025-10-18T11:30:00Z",
          "endsAt": "2025-10-19T07:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-KTO"
          },
          "startsAt": "2025-10-18T11:30:00Z",
          "endsAt": "2025-10-20T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "HA-BKB"
          },
          "startsAt": "2025-10-18T17:20:00Z",
          "endsAt": "2025-10-19T16:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-OMH"
          },
          "startsAt": "2025-10-19T13:00:00Z",
          "endsAt": "2025-10-21T08:00:00Z"
        },
        {
          "__typename": "MaintenanceBooking",
          "aircraft": {
            "callSign": "EC-NNI"
          },
          "startsAt": "2025-10-19T14:35:00Z",
          "endsAt": "2025-10-28T17:00:00Z"
        }
      ]
    }
  }
}`);

const flightsResponse = JSON.parse(`{
  "data": {
    "flights": {
      "nodes": [
        {
          "aircraft": {
            "callSign": "EC-OMG"
          },
          "offBlock": "2025-10-01T11:15:00Z",
          "onBlock": "2025-10-01T12:00:00Z",
          "primaryLog": {
            "durationSeconds": 2700,
            "startsAt": "2025-10-01T11:15:00Z",
            "endsAt": "2025-10-01T12:00:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMH"
          },
          "offBlock": "2025-10-01T12:30:00Z",
          "onBlock": "2025-10-01T13:30:00Z",
          "primaryLog": {
            "durationSeconds": 3600,
            "startsAt": "2025-10-01T12:30:00Z",
            "endsAt": "2025-10-01T13:30:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMH"
          },
          "offBlock": "2025-10-01T16:00:00Z",
          "onBlock": "2025-10-01T17:30:00Z",
          "primaryLog": {
            "durationSeconds": 5400,
            "startsAt": "2025-10-01T16:00:00Z",
            "endsAt": "2025-10-01T17:30:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMI"
          },
          "offBlock": "2025-10-02T08:10:00Z",
          "onBlock": "2025-10-02T09:10:00Z",
          "primaryLog": {
            "durationSeconds": 3600,
            "startsAt": "2025-10-02T08:10:00Z",
            "endsAt": "2025-10-02T09:10:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMI"
          },
          "offBlock": "2025-10-02T09:20:00Z",
          "onBlock": "2025-10-02T09:45:00Z",
          "primaryLog": {
            "durationSeconds": 1500,
            "startsAt": "2025-10-02T09:20:00Z",
            "endsAt": "2025-10-02T09:45:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OJP"
          },
          "offBlock": "2025-10-02T11:30:00Z",
          "onBlock": "2025-10-02T12:45:00Z",
          "primaryLog": {
            "durationSeconds": 4500,
            "startsAt": "2025-10-02T11:30:00Z",
            "endsAt": "2025-10-02T12:45:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OJP"
          },
          "offBlock": "2025-10-02T12:45:00Z",
          "onBlock": "2025-10-02T14:15:00Z",
          "primaryLog": {
            "durationSeconds": 5400,
            "startsAt": "2025-10-02T12:45:00Z",
            "endsAt": "2025-10-02T14:15:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "ALSIM LEGR"
          },
          "offBlock": "2025-10-07T09:00:00Z",
          "onBlock": "2025-10-07T10:30:00Z",
          "primaryLog": {
            "durationSeconds": 5400,
            "startsAt": "2025-10-07T09:00:00Z",
            "endsAt": "2025-10-07T10:30:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "offBlock": "2025-10-07T12:00:00Z",
          "onBlock": "2025-10-07T13:10:00Z",
          "primaryLog": {
            "durationSeconds": 4200,
            "startsAt": "2025-10-07T12:00:00Z",
            "endsAt": "2025-10-07T13:10:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OLL"
          },
          "offBlock": "2025-10-08T06:50:00Z",
          "onBlock": "2025-10-08T08:05:00Z",
          "primaryLog": {
            "durationSeconds": 4500,
            "startsAt": "2025-10-08T06:50:00Z",
            "endsAt": "2025-10-08T08:05:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMF"
          },
          "offBlock": "2025-10-09T13:35:00Z",
          "onBlock": "2025-10-09T14:45:00Z",
          "primaryLog": {
            "durationSeconds": 4200,
            "startsAt": "2025-10-09T13:35:00Z",
            "endsAt": "2025-10-09T14:45:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-MYJ"
          },
          "offBlock": "2025-10-10T16:19:00Z",
          "onBlock": "2025-10-10T19:30:00Z",
          "primaryLog": {
            "durationSeconds": 11460,
            "startsAt": "2025-10-10T16:19:00Z",
            "endsAt": "2025-10-10T19:30:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OLL"
          },
          "offBlock": "2025-10-13T12:45:00Z",
          "onBlock": "2025-10-13T14:15:00Z",
          "primaryLog": {
            "durationSeconds": 5400,
            "startsAt": "2025-10-13T12:45:00Z",
            "endsAt": "2025-10-13T14:15:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMD"
          },
          "offBlock": "2025-10-13T16:05:00Z",
          "onBlock": "2025-10-13T17:10:00Z",
          "primaryLog": {
            "durationSeconds": 3900,
            "startsAt": "2025-10-13T16:05:00Z",
            "endsAt": "2025-10-13T17:10:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMF"
          },
          "offBlock": "2025-10-14T07:00:00Z",
          "onBlock": "2025-10-14T08:00:00Z",
          "primaryLog": {
            "durationSeconds": 3600,
            "startsAt": "2025-10-14T07:00:00Z",
            "endsAt": "2025-10-14T08:00:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OLK"
          },
          "offBlock": "2025-10-14T10:00:00Z",
          "onBlock": "2025-10-14T11:25:00Z",
          "primaryLog": {
            "durationSeconds": 5100,
            "startsAt": "2025-10-14T10:00:00Z",
            "endsAt": "2025-10-14T11:25:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "offBlock": "2025-10-19T06:30:00Z",
          "onBlock": "2025-10-19T07:20:00Z",
          "primaryLog": {
            "durationSeconds": 3000,
            "startsAt": "2025-10-19T06:30:00Z",
            "endsAt": "2025-10-19T07:20:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-MYK"
          },
          "offBlock": "2025-10-20T07:05:00Z",
          "onBlock": "2025-10-20T08:05:00Z",
          "primaryLog": {
            "durationSeconds": 3600,
            "startsAt": "2025-10-20T07:05:00Z",
            "endsAt": "2025-10-20T08:05:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-MYK"
          },
          "offBlock": "2025-10-20T08:00:00Z",
          "onBlock": "2025-10-20T09:42:00Z",
          "primaryLog": {
            "durationSeconds": 6120,
            "startsAt": "2025-10-20T08:00:00Z",
            "endsAt": "2025-10-20T09:42:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMI"
          },
          "offBlock": "2025-10-20T10:30:00Z",
          "onBlock": "2025-10-20T12:10:00Z",
          "primaryLog": {
            "durationSeconds": 6000,
            "startsAt": "2025-10-20T10:30:00Z",
            "endsAt": "2025-10-20T12:10:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMD"
          },
          "offBlock": "2025-10-20T15:50:00Z",
          "onBlock": "2025-10-20T16:32:00Z",
          "primaryLog": {
            "durationSeconds": 2520,
            "startsAt": "2025-10-20T15:50:00Z",
            "endsAt": "2025-10-20T16:32:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMD"
          },
          "offBlock": "2025-10-20T16:32:00Z",
          "onBlock": "2025-10-20T17:08:00Z",
          "primaryLog": {
            "durationSeconds": 2160,
            "startsAt": "2025-10-20T16:32:00Z",
            "endsAt": "2025-10-20T17:08:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMD"
          },
          "offBlock": "2025-10-23T13:05:00Z",
          "onBlock": "2025-10-23T14:10:00Z",
          "primaryLog": {
            "durationSeconds": 3900,
            "startsAt": "2025-10-23T13:05:00Z",
            "endsAt": "2025-10-23T14:10:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "offBlock": "2025-10-24T07:15:00Z",
          "onBlock": "2025-10-24T08:50:00Z",
          "primaryLog": {
            "durationSeconds": 5700,
            "startsAt": "2025-10-24T07:15:00Z",
            "endsAt": "2025-10-24T08:50:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "offBlock": "2025-10-24T11:25:00Z",
          "onBlock": "2025-10-24T12:55:00Z",
          "primaryLog": {
            "durationSeconds": 5400,
            "startsAt": "2025-10-24T11:25:00Z",
            "endsAt": "2025-10-24T12:55:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMJ"
          },
          "offBlock": "2025-10-24T12:55:00Z",
          "onBlock": "2025-10-24T14:30:00Z",
          "primaryLog": {
            "durationSeconds": 5700,
            "startsAt": "2025-10-24T12:55:00Z",
            "endsAt": "2025-10-24T14:30:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OMH"
          },
          "offBlock": "2025-10-25T11:20:00Z",
          "onBlock": "2025-10-25T13:45:00Z",
          "primaryLog": {
            "durationSeconds": 8700,
            "startsAt": "2025-10-25T11:20:00Z",
            "endsAt": "2025-10-25T13:45:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OKK"
          },
          "offBlock": "2025-10-25T15:30:00Z",
          "onBlock": "2025-10-25T16:40:00Z",
          "primaryLog": {
            "durationSeconds": 4200,
            "startsAt": "2025-10-25T15:30:00Z",
            "endsAt": "2025-10-25T16:40:00Z"
          }
        },
        {
          "aircraft": {
            "callSign": "EC-OKK"
          },
          "offBlock": "2025-10-25T16:40:00Z",
          "onBlock": "2025-10-25T17:20:00Z",
          "primaryLog": {
            "durationSeconds": 2400,
            "startsAt": "2025-10-25T16:40:00Z",
            "endsAt": "2025-10-25T17:20:00Z"
          }
        }
      ]
    }
  }
}`);



// const a = await graphqlQuery(aircraftQuery);
// console.dir(a);

const ar = aircraftResponse.data.aircraft.nodes;
//console.dir(ar);

const aircrafts = [];

for(let i in ar){
    const callSign = ar[i].callSign;
    aircrafts[callSign] = {id:callSign, flights:[], maintenance:[], flightTime : 0, maintenanceTime : 0};
}


// GET FLIGHTS
const fr = flightsResponse.data.flights.nodes;
for(let i in fr){
    //console.dir(fq[i])
    
    const id = fr[i].aircraft.callSign;
   // console.dir(id)
    // const offBlock = fq[i].primaryLog.startsAt;
    // const onBlock = fq[i].primaryLog.endsAt;

    // const start = new Date(offBlock).getTime();
    // const end = new Date(onBlock).getTime();
    // const diff = Math.abs(end - start)/1000;

   // console.log(diff);

    //aircrafts[id].flights.push(fq[i].primaryLog);

    aircrafts[id]?.flights?.push(fr[i]?.primaryLog);
    let curTime = aircrafts[id]?.flightTime + fr[i]?.primaryLog.durationSeconds //fq[i].primaryLog.durationSeconds;
   // aircrafts[id]?.flightTime = curTime;
    aircrafts[id] =  { ...aircrafts[id],  flightTime: curTime };

    //console.dir(aircrafts[id]?.flights)


}






// GET MAINTENANCE
const mr = maintenanceResponse.data.bookings.nodes;
for(let i in fr){
    //console.dir(fr[i])
    
    const id = mr[i].aircraft.callSign;
    //console.dir(id)
    const startsAt = mr[i].startsAt;
    const endsAt = mr[i].endsAt;

    const startQueryTime = new Date(startQueryDate).getTime()/60000;
    const endQueryTime = new Date(endQueryDate).getTime()/60000;

    const startMaintenance = new Date(startsAt).getTime()/60000;
    const endMaintenance = new Date(endsAt).getTime()/60000;


    const start = (startQueryTime > startMaintenance) ? startQueryTime : startMaintenance ;
    const end = (endQueryTime < endMaintenance) ? endQueryTime: endMaintenance;

    const diff = Math.abs(end - start);


    console.dir({startQueryTime, endQueryTime, startQueryDate, endQueryDate, startMaintenance, endMaintenance})


   //console.log(diff);

    //aircrafts[id].flights.push(fr[i].primaryLog);

    aircrafts[id]?.maintenance?.push({startsAt:startsAt, endsAt:endsAt, durationSeconds:diff});
    let curTime = aircrafts[id]?.maintenanceTime + diff //fr[i].primaryLog.durationSeconds;
   // aircrafts[id]?.flightTime = curTime;
    aircrafts[id] =  { ...aircrafts[id],  maintenanceTime: curTime };

    //console.dir(aircrafts[id]?.flights)


}




delete(aircrafts['EC-OMG']);
// DISPLAY
// let t = [...Object.values(aircrafts)]; 
// t.sort((a,b) => {
//     let x = a.id;
//     let y = b.id ;
//    // console.log(JSON.stringify({x:x, y:y}))
//    return (x.localeCompare(y))
// });
//console.dir(aircrafts, {depth:null});


return {aircrafts};

}



//export default query;