package com.twitterclone.backend.controller;

import com.twitterclone.backend.model.Tweet;
import com.twitterclone.backend.repository.TweetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tweets")
public class TweetController {

    @Autowired
    private TweetRepository tweetRepository;

    @PostMapping("/post")
    public String postTweet(@RequestBody Tweet tweet) {
        tweetRepository.save(tweet);
        return "Tweet posted";
    }

    @GetMapping("/all")
    public List<Tweet> getAllTweets() {
        return tweetRepository.findAllByOrderByCreatedAtDesc();
    }
}
