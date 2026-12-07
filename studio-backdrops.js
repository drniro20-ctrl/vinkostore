/* =========================================================================
   VINKO STORE — 8 LUXURY PLASTER STUDIO BACKDROP ENGINE (HD 750x1000)
   ========================================================================= */
(function () {
  var FIELDS = {
  "charcoal": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGwAAAwEBAQEBAAAAAAAAAAAAAwQFAQIABgf/xAAmEAACAgEEAQMFAQAAAAAAAAABAgARAwQSITFBE1FhFCJxgZEj/8QAFwEBAQEBAAAAAAAAAAAAAAAAAAECA//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/APwfHo9xPEbx6I7aHBj+PSbWCgdxhdK25uKoTqykHTAMLHUFqdLtQsvR4qWjpwAN4I/UUyYvUPIIAPcIiHTtuC0AD2faCy4FxtV3+JV1OPa1Ag8e0SONbJY2TA+kvcQUPBFi/eH+sUL9wKOOwfMn48rDcAehcx2Z2BN89yih6/qC1G6xVQD4xvrwYDFqBiDcG7HUJlz255oVAUzAPqdrD+RfUaX7wQeJ3lb/AFDdmbkzEtyFH6kBlvpRbeOLnRYq64ybav4YomdsJv4qeXLubeD8yhrLiqwT17TNrMoHddmYH+3cST8zwycqoNc9QA5l5Nmq9oq4YGuT+DGtVlGMHgEyecgflYGfUWii74nePITx46k7E5AEZTIykMDyJBRXPSbB0pg8moDE0efEXR2LE38xbISrkA+ZQ0+bepDf2JZMwVjtPcx8jIQAeG7uLubaB//Z",
    "grain": 0.85
  },
  "slate": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAABAUCAwABBgf/xAAmEAACAgEEAgICAwEAAAAAAAABAgARAwQSITFBURMiBWEUcZGh/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAED/8QAFhEBAQEAAAAAAAAAAAAAAAAAAAER/9oADAMBAAIRAxEAPwDx3F+PskqsLTRkpSggxvi0HxsEXmWppSWynaVoVZmzMj/iUwsVKNbpAiFlN7jVVOgfSgqNwom64i/Lh3MGKkqp54gIDpSrgFRR7PqCZ0THkK/Zq7qPNZjtqArjniLnxgG63Wbkqu2+QMPobJFgnr+po/kUIIZWx5B2pgCO+1nBoLK8tvlL8kH9SxKZnUhl3gE7hVQckB6235/yD4tQUxMCh4bipY+ZbYEhTUaA8q/PrDYomDarR7cnJ7ElmJ+cFQexJZc7bvsADIq/c5x7VG4+BU18jq6oLJA/wwcas4UJ74qRx5i32B57uWJRroy7lJPB8eTNFDlPQNDk+5FcpVNx+1+fcwZTaKDX6gU51smiQR/yB5S6NTcn3cJ1WoGInjvzFuTMrsWDVzIqDan6KL4A5qWYc5cbTW337ivExKgmF48jJypqoDRdWWG0dKaoSvJrBksE0fEFwu1Mb5geViuQgE8GAwfUDIhVh15qLs2YI52dH1ItldCFDGm7grk7qgf/2Q==",
    "grain": 0.85
  },
  "taupe": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAABAUAAwYCAQf/xAApEAACAgEDBAIBBAMAAAAAAAABAgMRAAQSIRMxQVEFIhQjMnGRYYGx/8QAGAEBAQEBAQAAAAAAAAAAAAAAAQACBAP/xAAWEQEBAQAAAAAAAAAAAAAAAAAAARH/2gAMAwEAAhEDEQA/AMLF8RYOxRYPbCToCU2orWO+P49GN3TQcjnPPxCFlattnOTXVjOjQx7/ALJzWBfKaFVRNgvqeB4rNRPpRVsKbbfbFMqKXDlTtFqMdDNnRlJBFtoEXu9HF88EauVG5qPOaPXJbtX89sUSabmxRJsnNazX1B6Ry0VOQNwHex6/nBdR8nFtagyOvBjPjKPyZI0aQeGHbuRgUys0rSHcd3J4zzjdM/yDKhIW947+hi8wgStaBq+wvteSDVdNVBU8vXHrO55gVfkAg8jFFkWnGo1sqsP9YJrfjWWc/egeaAy4u0es3rZN51qNT97farHk8Ygzl6sibYgWbtQF0MqExk1HSU2e15U2v/HhbsSwA45yiFju3IQD4IPIwQmRWisWxokCu2TpyTOXHI/7keQpD9kJ3diebyJqv1FS9oAoA+BgQuoh3Fm3EH36xfqQ6PTDcfd4frtYsSgADn1iiRkemWUgHwM1GVs+pLybL+oHg5bptQXKxuLQH+8SxysUTn1hyTPHRU0ecrFDk/IdQJf7VJFV6wbUatJVtaD3fAwSBmMbizzitmZJSAxAH+cpFppLMJ0O76lfIHjEuo1DRSEI1KSTl2onkjbohzsYc/1iyR2ZyCbrEP/Z",
    "grain": 0.78
  },
  "navy": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAgMEAQAFCP/EACYQAAICAgIBAwQDAAAAAAAAAAECABEDIRJBMQQTIiNRYYEykbH/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQIEA//EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8A+cU9PfgRo9Ma1LcXp+OhGDESHNVOzHPrzDgo0RMy4AE5DvVS9sdebsydlJOx8QYsJXnnEQQK8wGTixFyzKP8k9AHe5ixY95GBJ7oWLnP6hQCKIPYMlXIwHK6ozGBZiS3mejKj3OYJCnfiL4/O/3uLTIEFE9wnyfy8QJ3HPPXcXlwfLRnOfqX3Cd97C/1MqeAXFBbI/EEsfc4jfUFc5RT+dTEJJsaMoN8dE9/acQzTmcov3vuYrm1HiELyLsxLWDuz+47Nk4Saw+7qSqI5CaHUJXJoXqTIxoRwYrsSKf7vIC/AMB8wN0dwUOjJ20xH2gOd+akSdmo6M0sVIAJoxZ8yUf/2Q==",
    "grain": 0.85
  },
  "forest": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGwAAAgMAAwAAAAAAAAAAAAAAAwQBAgUABgf/xAAmEAACAgEEAQQCAwAAAAAAAAABAgMRAAQSITFBEyJRYTJxgZGh/8QAFwEBAQEBAAAAAAAAAAAAAAAAAQACA//EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8A8Hi0m9qAxpNFY20Qfm80Y9KAQFocYVdMxka+OKvOGuLIOmCcEYLVaYCHeo5Jqs2m0wUAOO/rEpIyW5sqpy1MU6ZlYAjg9/WAmiRHIs5ratAGAA8dViLILJIPOalLsgcSsvpuBY/o4RtcqLtdSkq/7iEbFQSBRAvKyhnIkIYjyc5g8NS0o3L30BeDP5Uw3A94nHOU3UPjgYeWf8jVcYotLUmqo1z8YDVQASCz4yJSTIGrnCyTm/cR+6xIqO5Xags5VpGDrGG3UOfi8XWYxrYN8VlA7O1jzgjroFJHZGQFMoA3fWDDVHu7vzeSspG1eue8hikickHkjFnUg1YP84fVTeldUTiBlWU30fOMKhnJRQDfGXilYkCzXxiEbELjUbG7zVhw8NSxBUilBwUmrVmJBN4KJyWOLMbkI8YYDnrGVCGF4jNJTe3OTMU27TV8HFyxJOakMf/Z",
    "grain": 0.85
  },
  "espresso": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAgMEAQUACP/EACYQAAICAgAGAgIDAAAAAAAAAAECABEDIQQSIjFBURNhMnEzgdH/xAAZAQADAQEBAAAAAAAAAAAAAAAAAQIDBAX/xAAZEQEBAQEBAQAAAAAAAAAAAAAAAQIREiH/2gAMAwEAAhEDEQA/APnnHw3M9ASleFAWiDZlmPhQlULuNHDscpDCqE5Lp6cw5R4bk2V1PZeHU4i/kUKnQbCQos6krrsrVgQmhcxzWwEAdMXlUY2ABM6OcKVXlkbDqP8AkuVjc8d7Fn6VOjYrfgwjx26dSre/cjxsSprWoGQsxDEGplx0ela8T8llV+osoGYcw76P3J0y/GGI9RzZ7K6rWocLqfif5lGq+oOXAhI6gP3AztzEEd5rMwA/Ht5lyIt+nIx/BRutQMjOpVO/uKx5jj6hR1BDknm9w4Xr4oZKGz43M5SwADdpit08139zOche9XuB9Y6brzEt0n3/AHG58nLZsSU5A5smjHEaoRmtFFj7hKx8X+pJjY1H2RRlcZTSr5CAV7AQWziyL+olGLNsxWTTRcV6O+QsSp3EuVJ0YDMVUEGjAdiDqVIi6f/Z",
    "grain": 0.85
  },
  "silver": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGQAAAwADAAAAAAAAAAAAAAAAAwQFAQIG/8QAJxAAAgEEAQQBBQEBAAAAAAAAAQIRAAMEIRIiMUFRBRQyYXGRE4H/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAQID/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwDq7Hx7PcaAf0O1Mt8fyTgAyud96q2rAWAgifNbfTu115B0Irowgtii2QGAPo0LMxQLTXV2ftA9/mrD44Ah5/lIN1sVYdKbNEiCcN7ZXioAY9U+vdBzFFm7xDuxjcCrmaijjx3I7RSIAViWXv4jtQdeLwiUAPIanwa0b5ILIdGS53j3SS3HVWcNAGxQb7i6waYnRNFNjMNzrVJ8QaE9u25lgDyGxSAyWs8wAW2O3mjvkAPswCJAIolCynFzNRdHXjtFYycIOwKuBqIJik8puTqyyDFM3L7SJ4RGpE0MHGQ0m2qgmNUtk3ilxbadRHcejQVyzYtEyGgRoUslws5ae9FUWAQnkSYA1+aHu8fu0vugG8VQkNy8TNaC86ADlBkEDx+6IYvKC0HuB4pd3VCAYfWt9qxl5X+XLYMd4qd9Sl9maSreaAD/ACLPZVAVIjZBrNnKY6luPrya57DuuLQMzVJ7jIqlSQTBmirIzRLWgICkf9FAu54d3EkHtFJ4zEsWJJJE0leYi80eRNBTbLNy2yMJ1s1Lycjjc6GI1BpfMuvaVGRipY7/ALSmTcZbhANVH//Z",
    "grain": 0.72
  },
  "burgundy": {
    "src": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAA8AC0DASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQAAgUBBgf/xAAnEAACAQMDAwQDAQAAAAAAAAABAgADESEEEjEiQWETUXGBBTKRof/EABkBAAMBAQEAAAAAAAAAAAAAAAACAwEEBf/EABgRAQEBAQEAAAAAAAAAAAAAAAABEQIS/9oADAMBAAIRAxEAPwD4BS0e4YHEOdJ0dPbmaVPTZsnaRdM3pOxxmQ17fjGSNMAbEWMpqdMEQFRfdNSpRxm97GKPyCVJUG0NJeYy2obGAIFjyfaCemEcjcT9TQ1CdR+IrYDkf5HlRvMemSswJKKHKm48iVf8hTscFSMFYolRlQMD3sYJh1EkYOcyeOu9HfVLKSo/bPxBNS672857GCo1toC2JG6EfUDqva8CeibDfqiGFpStpxuwbStYk1QwhXrtfJX+Rk9gw3OvSLC+TKeoXq7VyPcwJrmmhUXIYyqMRkWHm8MN6MFSM5+pxkaodwPx5lTUYLYHnvIKhuoBt8wLodVcmLtcG3P3Caits9or6gqEnibITqo9Us3OISm+42bIiSMbCGFRl4No1ic6ODU3tft2g3r7wc5gU6lN4AnJ8QwXumGq71IIizPZjtvOOxDAA4PMC7G82RLrvX//2Q==",
    "grain": 0.85
  }
};

  window.VINKO_STUDIO_FIELDS = FIELDS;

  window.initVinkoStudioBackdrops = function (baseBackdropSrc, backdropMap, onUpdated) {
    var keys = Object.keys(FIELDS);
    var fieldImgs = {};
    var loadedFields = 0;

    function trySynthesizeHd(baseImg) {
      var W = 750, H = 1000;
      var grainArr = null;
      if (baseImg && baseImg.naturalWidth > 0) {
        try {
          var c1 = document.createElement("canvas");
          c1.width = W; c1.height = H;
          var x1 = c1.getContext("2d");
          x1.drawImage(baseImg, 0, 0, W, H);
          var d1 = x1.getImageData(0, 0, W, H).data;

          var c2 = document.createElement("canvas");
          c2.width = W; c2.height = H;
          var x2 = c2.getContext("2d");
          x2.filter = "blur(20px)";
          x2.drawImage(baseImg, -36, -36, W + 72, H + 72);
          var d2 = x2.getImageData(0, 0, W, H).data;

          grainArr = new Int16Array(W * H);
          for (var i = 0, p = 0; i < W * H; i++, p += 4) {
            var l1 = (d1[p] + d1[p + 1] + d1[p + 2]) / 3;
            var l2 = (d2[p] + d2[p + 1] + d2[p + 2]) / 3;
            grainArr[i] = Math.round(l1 - l2);
          }
        } catch (e) {
          grainArr = null;
        }
      }

      keys.forEach(function (k) {
        var fImg = fieldImgs[k];
        if (!fImg) return;
        var gScale = FIELDS[k].grain || 0.82;
        var cv = document.createElement("canvas");
        cv.width = W; cv.height = H;
        cv.naturalWidth = W; cv.naturalHeight = H;
        cv.complete = true;
        var ctx = cv.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(fImg, 0, 0, W, H);

        if (grainArr) {
          var imgData = ctx.getImageData(0, 0, W, H);
          var px = imgData.data;
          for (var y = 0; y < H; y++) {
            var ny = (y / (H - 1)) * 2 - 1;
            var ny2 = ny * ny;
            var rowOff = y * W;
            for (var x = 0; x < W; x++) {
              var nx = (x / (W - 1)) * 2 - 1;
              var r2 = nx * nx + ny2;
              var vig = r2 > 0.45 ? (1 - 0.05 * Math.min(1.5, r2 - 0.45)) : 1;
              var idx = rowOff + x;
              var g = grainArr[idx] * gScale;
              var q = idx * 4;
              var r = (px[q] + g) * vig;
              var gg = (px[q + 1] + g) * vig;
              var b = (px[q + 2] + g) * vig;
              px[q]     = r < 0 ? 0 : (r > 255 ? 255 : r);
              px[q + 1] = gg < 0 ? 0 : (gg > 255 ? 255 : gg);
              px[q + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }
        backdropMap[k] = cv;
        try {
          FIELDS[k].thumbUrl = cv.toDataURL("image/jpeg", 0.72);
        } catch (e2) {}
      });
      if (typeof onUpdated === "function") onUpdated();
    }

    keys.forEach(function (k) {
      var im = new Image();
      im.onload = function () {
        fieldImgs[k] = im;
        if (!backdropMap[k]) backdropMap[k] = im;
        loadedFields++;
        if (loadedFields === keys.length) {
          var baseIm = new Image();
          baseIm.crossOrigin = "anonymous";
          baseIm.onload = function () { trySynthesizeHd(baseIm); };
          baseIm.onerror = function () { trySynthesizeHd(null); };
          baseIm.src = baseBackdropSrc;
        }
      };
      im.src = FIELDS[k].src;
    });
  };
})();
